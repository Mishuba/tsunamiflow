console.log("Task Worker:" + import.meta.url);

class TaskWorkerShu {
    TimerTrigger = new Set();
    workers = {
        image: new Worker(new URL("./kid/ImageWebWorker.js", import.meta.url), { type: "module" }),
        input: new Worker(new URL("./kid/GameInputWebWorker.js", import.meta.url), { type: "module" }),
        media: new Worker(new URL("./kid/MediaWebWorker.js", import.meta.url), { type: "module" }),
        world: new Worker(new URL("./kid/GameWorldWebWorker.js", import.meta.url), { type: "module" }),
        ai: new Worker(new URL("./kid/AiWebWorker.js", import.meta.url), { type: "module" }),
        video: new Worker(new URL("./kid/VideoWebWorker.js", import.meta.url), { type: "module" }),
    };

    constructor(options) {
        this.options = options || {};
    }
    async tycadome(id, type, action, meta, state, mode, payload, transfer = []) {
        let tf = {
            "id": id, //options.id
            "type": type, //command
            "action": action, // video.start
            "meta": meta, // {}
            "timestamp": Math.floor(Date.now() / 1000),
            "state": state, // {}
            "mode": mode, //"async"
            "payload": payload // {},
        };

        // Attach transferables only if valid
        const safeTransfer = [];

        if (Array.isArray(transfer) && transfer.length > 0) {
            for (const item of transfer) {
                if (
                    item instanceof ArrayBuffer ||
                    item instanceof MessagePort ||
                    item instanceof ImageBitmap ||
                    item instanceof OffscreenCanvas ||
                    item instanceof AudioData ||
                    item instanceof VideoFrame
                ) {
                    safeTransfer.push(item);
                }
            }
        }

        tf.transfer = safeTransfer;

        return tf;
    }
    async startTime() {
        this.TaskTimerOk = setInterval(() => {
            const now = new Date();

            const hour = now.getHours();
            const minute = now.getMinutes();

            const key = `${hour}:${minute}`;

            if (minute % 5 === 0 && !this.TimerTrigger.has(key)) {
                this.TimerTrigger.add(key);

                // trigger
            }

            if (!this.TimerTrigger.has(key)) {
                self.postMessage(this.tycadome(
                    "tycadome-guest" /*+ Date.now()*/,
                    "timer",
                    "scheduled.timer",
                    {
                        source: "web",
                        target: "device:web-001",
                        layer: "tf",
                        worker: "task",
                        backend: false
                    },
                    {
                        status: "pending",
                        priority: "low"
                    },
                    "async",
                    {
                        system: "Tf Time",
                        time: key,
                    }));
            } else {
                self.postMessage(this.tycadome(
                    "tycadome-guest" /*+ Date.now()*/,
                    "timer",
                    "scheduled.timer",
                    {
                        source: "web",
                        target: "device:web-001",
                        layer: "tf",
                        worker: "task",
                        backend: false
                    },
                    {
                        status: "pending",
                        priority: "low"
                    },
                    "async",
                    {
                        system: "Tf Schedule",
                        time: key,
                    }));
            }

            if (TheRealTime === "23:59") {
                this.TimerTrigger.clear();
            }
            return key;
        }, 60000);
    }
    async setupWorkerThings() {
        Object.entries(this.workers).forEach(([name, worker]) => {
            if (!worker) {
                console.warn(`Child worker ${name} failed to start.`);
                return;
            }

            worker.onmessage = async (e) => {
                const message = e.data;

                // Internal worker-to-worker communication
                const target = message?.meta?.worker;

                if (
                    message?.meta?.internal === true &&
                    target &&
                    this.workers[target]
                ) {
                    this.workers[target].postMessage(
                        message,
                        message.transfer || []
                    );

                    return;
                }

                // External response: send it to the main thread
                self.postMessage(
                    await this.tycadome(
                        message.id || crypto.randomUUID(),
                        message.type || name,
                        message.action || "completed",
                        message.meta || {
                            source: name,
                            layer: "compute",
                            worker: name
                        },
                        message.state || {
                            status: "completed",
                            priority: "low"
                        },
                        message.mode || "async",
                        message.payload || {},
                        message.transfer || []
                    )
                );
            };

            worker.onerror = async (errEvent) => {
                self.postMessage(
                    await this.tycadome(
                        crypto.randomUUID(),
                        name,
                        "worker.error",
                        {
                            source: name,
                            message: errEvent?.message || errEvent?.type || null
                        },
                        {
                            status: "failed",
                            priority: "low"
                        },
                        "async",
                        {
                            message: errEvent?.message || null,
                            filename: errEvent?.filename || null,
                            lineno: errEvent?.lineno || null,
                            colno: errEvent?.colno || null,
                            stack: errEvent?.error?.stack || null
                        }
                    )
                );
            };
        });
    }

    async ShuOnMessages(e) {
        const task = e.data;
        const target = task?.meta?.worker;

        if (!target) {
            self.postMessage(
                await this.tycadome(
                    task?.id || crypto.randomUUID(),
                    "system",
                    "routing.error",
                    { reason: "Missing meta.worker" },
                    { status: "failed", priority: "low" },
                    "async",
                    task
                )
            );
            return;
        }

        // Task Worker handles its own commands
        if (target === "task") {
            if (
                task.type === "timer" &&
                task.action === "scheduled.timer"
            ) {
                console.log(`task worker received event: ${task.type} at ${task.action}`);
            }
            return;
        }

        // Route to child workers
        if (!this.workers[target]) {
            self.postMessage(
                await this.tycadome(
                    task.id || crypto.randomUUID(),
                    "system",
                    "routing.error",
                    {
                        reason: "Invalid worker target",
                        received: target
                    },
                    { status: "failed", priority: "low" },
                    "async",
                    task
                )
            );
            return;
        }

        this.workers[target].postMessage(
            task,
            task.transfer || []
        );
    }
}

const Ruby = new TaskWorkerShu();

//Ruby.startTime();
Ruby.setupWorkerThings();

onmessage = async (e) => {
    await Ruby.ShuOnMessages(e);
};

onerror = (err) => {
    console.error("Task Worker Error:", err);
}