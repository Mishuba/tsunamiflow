import { updates } from "./T/Arrays/Homepage/homepage.js";
import { gameComponent } from "./N/Games/Class/planetuniverse.js";
import { letsDoIt } from "./N/Games/Class/gamemechanics.js";
import { HeaderWeather } from "./T/Class/weather.js";
import { tfIframe } from "./../../Iframe/Js/TfIframe.js";
import { TfPrintful } from "./T/Class/Tycadome.js";
import { TsunamiFlowImageEngine } from "./T/Class/Elder/Img.js";
import { Studio } from "./T/Class/Studio.js";
import { TsunamiLiveVideoController } from "./T/Class/LiveVidController.js";
import { SimpleDQNModel } from "./T/Class/Elder/Adult/Teen/Child/Toddler/Infant/Fetus/ai.js";
import { AiMaster } from "./T/Class/Elder/ai7.js";
import { core } from "./T/Class/Elder/Adult/Teen/Child/Toddler/Infant/Fetus/core.js";

export class maxwell extends core {
    mainSectionWidth = 800;
    mainSectionHeight = 600;
    TfWotd = null;
    TfTimeHead = null;
    mainOffscreenCanvas = null;
    buttonPressed = null;
    reconnectTimer = null;
    listeners = {};
    domListeners = new Map();
    isItOk = null;
    worker = null;
    sharedWorker = null;
    wsUrl = null;
    tsunamisocket = null;
    tsunamisocketlink = "wss://world.tsunamiflow.club/ws";
    reconnectInterval = 2000;
    mainSection = null;
    chatBox = null;
    site = new HeaderWeather();
    /*
        navButtons = {
            //homepage: //document.getElementById("tfHome"),
            roster: document.getElementById("tfRoster"),
            news: document.getElementById("tfNews"),
            Competitions: document.getElementById("tfCompetitions"),
            TFnetwork: document.getElementById("tfNetwork"),
            Community: document.getElementById("tfCommunity")
        };
        */
    user = new TfPrintful({
        stripePublicKey: "pk_live_51LEZXZDEt62FFVusTpTno0riC4cY20IoRtuiM2UnA3AHUdwAAxRj3qaev1RUwonD1pSzOOLmDYUXg9NiOBngYfUy005Tw1msUZ",
        backendUrl: "https://world-l87q.onrender.com/"
    });
    membershipCostEl = null;
    paymentTypeEl = null;
    hiddenMC = null;
    hiddenPT = null;
    sections = {
        free: null,
        regular: null,
        vip: null,
        team: null,
        address: null,
        costInfo: null
    };
    chatInput = null;
    imageEngine = new TsunamiFlowImageEngine();
    //soundEngine = null;
    radiocollapsed = false;
    radiodock = null;
    radiotoggle = null;
    radioheader = null;
    RadioCanvas = null;
    RadioOffscreenCanvas = null;
    audioTitle = null;
    audioSystem = null;
    audioLast = null;
    audioRestart = null;
    audioStart = null;
    audioSkip = null;
    videoEngine = new TsunamiLiveVideoController();
    VideoCanavs = null;
    VideoOffscreenCanvas = null;
    includeVideo = null;
    includeAudio = null;
    liveStreamKey = null;
    liveStreamRole = null;
    newplaylistoptions = null;
    VideoDownload = null;
    userFields = null;
    extraFields = null;
    membershipSelect = null;
    paypalRegularElement = null;
    paypalVipElement = null;
    paypalTeamElement = null;
    screenStream = null;
    mediaBin = {
        webcams: {},
        videos: {},
        images: {},
        screens: {}
    };
    TsunamiKeyboard = null;
    gameRepeatTag = false;
    gameIdleTag = false;
    inputStates = new Map();

    stickmanSprite = null;
    stickmanBackground = null;
    stickman = new gameComponent(
        30,
        30,
        "black",
        this.stickmanSprite, //,
        0,
        30,
        "sprite",
        0,
        0,
        120,
        120,
        "15px",
        "Consolas",
        100,
        100,
        "center",
        "alphabetic",
        "inherit",
        0,
        "auto",
        "normal",
        "normal",
        "auto",
        0,
        undefined,
        updates,
        "stand",
        this.stickmanBackground,//,
        "Hubert",
        "Maxwell",
        "StickMan",
        [
            { name: "health", points: 1 },
            { name: "stamina", points: 1 },
            { name: "weight", points: 1 },
            { name: "strength", points: 1 },
            { name: "agility", points: 1 }
        ],
        [
            { name: "Science", level: 0, experience: 0 },
            { name: "Creativity", level: 0, experience: 0 },
            { name: "Math", level: 0, experience: 0 },
            { name: "Memory", level: 0, experience: 0 },
            { name: "Awareness", level: 0, experience: 0 }
        ],
        [
            { name: "Reflection", level: 0, experience: 0 },
            { name: "honesty", level: 0, experience: 0 },
            { name: "deception", level: 0, experience: 0 },
            { name: "manipulation", level: 0, experience: 0 },
            { name: "charisma", level: 0, experience: 0 }
        ],
        [
            { name: "feelings", level: 0, experience: 0 },
            { name: "mood", level: 0, experience: 0 },
            { name: "temper", level: 0, experience: 0 },
            { name: "attitude", level: 0, experience: 0 },
            { name: "perspective", level: 0, experience: 0 }
        ],
        [
            { name: "consciousness", level: 0, experience: 0 },
            { name: "time", level: 0, experience: 0 },
            { name: "dimension", level: 0, experience: 0 },
            { name: "space", level: 0, experience: 0 },
            { name: "defense", level: 0, experience: 0 }
        ],
        [
            { name: "fire", level: 0, experience: 0 },
            { name: "water", level: 0, experience: 0 },
            { name: "air", level: 0, experience: 0 },
            { name: "lightning", level: 0, experience: 0 },
            { name: "earth", level: 0, experience: 0 }
        ],
        [
            { name: "magic", level: 0, experience: 0 },
            { name: "ESP", level: 0, experience: 0 },
            { name: "dexterity", level: 0, experience: 0 },
            { name: "genetic", level: 0, experience: 0 },
            { name: "personal", level: 0, experience: 0 }
        ],
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1
    );
    AckmaHawkSprite = null;
    AckmaHawkBackground = null;
    ackmaHawk = new AiMaster({
        inputSize: 4,
        outputSize: 2,
        actions: ['left', 'right'],
        alpha: 0.1,
        gamma: 0.99,
        epsilon: 0.1,
        sprite: new gameComponent(
            30,
            30,
            "https://www.tsunamiflow.club/Pictures/Games/Sprites/Stickman/Sheets/standingNwalking.png",
            60,
            160,
            "sprite",
            0,
            0,
            120,
            120,
            "30px",
            "Consolas",
            280,
            40,
            "center",
            "alphabetic",
            "inherit",
            0,
            "auto",
            "normal",
            "normal",
            "auto",
            0,
            undefined,
            [],
            "stand",
            "https://www.tsunamiflow.club/Pictures/Logo/Tsunami Flow Logo.png",
            "Mishuba",
            "Feilong",
            "Ackma Hawk",
            [
                { name: "health", points: 1 },
                { name: "stamina", points: 1 },
                { name: "weight", points: 1 },
                { name: "strength", points: 1 },
                { name: "agility", points: 1 }
            ],
            [
                { name: "Science", level: 0, experience: 0 },
                { name: "Creativity", level: 0, experience: 0 },
                { name: "Math", level: 0, experience: 0 },
                { name: "Memory", level: 0, experience: 0 },
                { name: "Awareness", level: 0, experience: 0 }
            ],
            [
                { name: "Reflection", level: 0, experience: 0 },
                { name: "honesty", level: 0, experience: 0 },
                { name: "deception", level: 0, experience: 0 },
                { name: "manipulation", level: 0, experience: 0 },
                { name: "charisma", level: 0, experience: 0 }
            ],
            [
                { name: "feelings", level: 0, experience: 0 },
                { name: "mood", level: 0, experience: 0 },
                { name: "temper", level: 0, experience: 0 },
                { name: "attitude", level: 0, experience: 0 },
                { name: "perspective", level: 0, experience: 0 }
            ],
            [
                { name: "consciousness", level: 0, experience: 0 },
                { name: "time", level: 0, experience: 0 },
                { name: "dimension", level: 0, experience: 0 },
                { name: "space", level: 0, experience: 0 },
                { name: "defense", level: 0, experience: 0 }
            ],
            [
                { name: "fire", level: 0, experience: 0 },
                { name: "water", level: 0, experience: 0 },
                { name: "air", level: 0, experience: 0 },
                { name: "lightning", level: 0, experience: 0 },
                { name: "earth", level: 0, experience: 0 }
            ],
            [
                { name: "magic", level: 0, experience: 0 },
                { name: "ESP", level: 0, experience: 0 },
                { name: "dexterity", level: 0, experience: 0 },
                { name: "genetic", level: 0, experience: 0 },
                { name: "personal", level: 0, experience: 0 }
            ],
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1
        )
    });

    HaluSprite = null;
    HaluBackground = null;
    Halu = new AiMaster({
        inputSize: 4,
        outputSize: 2,
        actions: ['left', 'right'],
        alpha: 0.1,
        gamma: 0.99,
        epsilon: 0.1,
        sprite: new gameComponent(
            30,
            30,
            "black",
            this.stickmanSprite, //,
            0,
            30,
            "test",
            0,
            0,
            120,
            120,
            "15px",
            "Consolas",
            100,
            100,
            "center",
            "alphabetic",
            "inherit",
            0,
            "auto",
            "normal",
            "normal",
            "auto",
            0,
            undefined,
            updates,
            "stand",
            this.stickmanBackground,//,
            "Halu",
            "Jackson",
            "Maxwell",
            [
                { name: "health", points: 1 },
                { name: "stamina", points: 1 },
                { name: "weight", points: 1 },
                { name: "strength", points: 1 },
                { name: "agility", points: 1 }
            ],
            [
                { name: "Science", level: 0, experience: 0 },
                { name: "Creativity", level: 0, experience: 0 },
                { name: "Math", level: 0, experience: 0 },
                { name: "Memory", level: 0, experience: 0 },
                { name: "Awareness", level: 0, experience: 0 }
            ],
            [
                { name: "Reflection", level: 0, experience: 0 },
                { name: "honesty", level: 0, experience: 0 },
                { name: "deception", level: 0, experience: 0 },
                { name: "manipulation", level: 0, experience: 0 },
                { name: "charisma", level: 0, experience: 0 }
            ],
            [
                { name: "feelings", level: 0, experience: 0 },
                { name: "mood", level: 0, experience: 0 },
                { name: "temper", level: 0, experience: 0 },
                { name: "attitude", level: 0, experience: 0 },
                { name: "perspective", level: 0, experience: 0 }
            ],
            [
                { name: "consciousness", level: 0, experience: 0 },
                { name: "time", level: 0, experience: 0 },
                { name: "dimension", level: 0, experience: 0 },
                { name: "space", level: 0, experience: 0 },
                { name: "defense", level: 0, experience: 0 }
            ],
            [
                { name: "fire", level: 0, experience: 0 },
                { name: "water", level: 0, experience: 0 },
                { name: "air", level: 0, experience: 0 },
                { name: "lightning", level: 0, experience: 0 },
                { name: "earth", level: 0, experience: 0 }
            ],
            [
                { name: "magic", level: 0, experience: 0 },
                { name: "ESP", level: 0, experience: 0 },
                { name: "dexterity", level: 0, experience: 0 },
                { name: "genetic", level: 0, experience: 0 },
                { name: "personal", level: 0, experience: 0 }
            ],
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1
        )
    });
    game = new letsDoIt(
        "Homepage Game", this.stickman
    );
    iframe = new tfIframe(
        document.createElement("iframe"),
        [
            "Welcome to tsunamiflow.club",
            "This is the homebase for Tsunami Flow",
            "We are currently working on content for the website.",
            "Come by often and check for updates.",
            "Please be patient"
        ],
        this.game
    );
    ai = new AiMaster({
        inputSize: 4, outputSize: 2, actions: ['left', 'right'], alpha: 0.1, gamma: 0.99, epsilon: 0.1, sprite: new gameComponent(
            30,
            30,
            "black",
            this.stickmanSprite, //,
            0,
            30,
            "sprite",
            0,
            0,
            120,
            120,
            "15px",
            "Consolas",
            100,
            100,
            "center",
            "alphabetic",
            "inherit",
            0,
            "auto",
            "normal",
            "normal",
            "auto",
            0,
            undefined,
            updates,
            "stand",
            this.stickmanBackground,//,
            "Hubert",
            "Maxwell",
            "StickMan",
            [
                { name: "health", points: 1 },
                { name: "stamina", points: 1 },
                { name: "weight", points: 1 },
                { name: "strength", points: 1 },
                { name: "agility", points: 1 }
            ],
            [
                { name: "Science", level: 0, experience: 0 },
                { name: "Creativity", level: 0, experience: 0 },
                { name: "Math", level: 0, experience: 0 },
                { name: "Memory", level: 0, experience: 0 },
                { name: "Awareness", level: 0, experience: 0 }
            ],
            [
                { name: "Reflection", level: 0, experience: 0 },
                { name: "honesty", level: 0, experience: 0 },
                { name: "deception", level: 0, experience: 0 },
                { name: "manipulation", level: 0, experience: 0 },
                { name: "charisma", level: 0, experience: 0 }
            ],
            [
                { name: "feelings", level: 0, experience: 0 },
                { name: "mood", level: 0, experience: 0 },
                { name: "temper", level: 0, experience: 0 },
                { name: "attitude", level: 0, experience: 0 },
                { name: "perspective", level: 0, experience: 0 }
            ],
            [
                { name: "consciousness", level: 0, experience: 0 },
                { name: "time", level: 0, experience: 0 },
                { name: "dimension", level: 0, experience: 0 },
                { name: "space", level: 0, experience: 0 },
                { name: "defense", level: 0, experience: 0 }
            ],
            [
                { name: "fire", level: 0, experience: 0 },
                { name: "water", level: 0, experience: 0 },
                { name: "air", level: 0, experience: 0 },
                { name: "lightning", level: 0, experience: 0 },
                { name: "earth", level: 0, experience: 0 }
            ],
            [
                { name: "magic", level: 0, experience: 0 },
                { name: "ESP", level: 0, experience: 0 },
                { name: "dexterity", level: 0, experience: 0 },
                { name: "genetic", level: 0, experience: 0 },
                { name: "personal", level: 0, experience: 0 }
            ],
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1
        )
    });
    // new AiInterface({inputSize: 4,outputSize: 2,actions: ['left', 'right'],alpha: 0.1,gamma: 0.99,epsilon: 0.1,});
    aiWorkerPromises = new Map(); // Track worker promises by ID
    aiMessageId = 0;
    TimerTimes = ["00:00", "00:05", "00:10", "00:15", "00:20", "00:30", "00:40", "00:45", "00:50", "01:00", "01:05", "01:10", "01:15", "01:20", "01:30", "01:40", "01:45", "01:50", "02:00", "02:05", "02:10", "02:15", "02:20", "02:30", "02:40", "02:45", "02:50", "03:00", "03:05", "03:10", "03:15", "03:20", "03:30", "03:40", "03:45", "03:50", "04:00", "04:05", "04:10", "04:15", "04:20", "04:30", "04:40", "04:45", "04:50", "05:00", "05:05", "05:10", "05:15", "05:20", "05:30", "05:40", "05:45", "05:50", "06:00", "06:05", "06:10", "06:15", "06:20", "06:30", "06:40", "06:45", "06:50", "07:00", "07:05", "07:10", "07:15", "07:20", "07:30", "07:40", "07:45", "07:50", "08:00", "08:05", "08:10", "08:15", "08:20", "08:30", "08:40", "08:45", "08:50", "09:00", "09:05", "09:10", "09:15", "09:20", "09:30", "09:40", "09:45", "09:50", "10:00", "10:05", "10:10", "10:15", "10:20", "10:30", "10:40", "10:45", "10:50", "11:00", "11:05", "11:10", "11:15", "11:20", "11:30", "11:40", "11:45", "11:50", "12:00", "12:05", "12:10", "12:15", "12:20", "12:30", "12:40", "12:45", "12:50", "13:00", "13:05", "13:10", "13:15", "13:20", "13:30", "13:40", "13:45", "13:50", "14:00", "14:05", "14:10", "14:15", "14:20", "14:30", "14:40", "14:45", "14:50", "15:00", "15:05", "15:10", "15:15", "15:20", "15:30", "15:40", "15:45", "15:50", "16:00", "16:05", "16:10", "16:15", "16:20", "16:30", "16:40", "16:45", "16:50", "17:00", "17:05", "17:10", "17:15", "17:20", "17:30", "17:40", "17:45", "17:50", "18:00", "18:05", "18:10", "18:15", "18:20", "18:30", "18:40", "18:45", "18:50", "19:00", "19:05", "19:10", "19:15", "19:20", "19:30", "19:40", "19:45", "19:50", "20:00", "20:05", "20:10", "20:15", "20:20", "20:30", "20:40", "20:45", "20:50", "21:00", "21:05", "21:10", "21:15", "21:20", "21:30", "21:40", "21:45", "21:50", "22:00", "22:05", "22:10", "22:15", "22:20", "22:30", "22:40", "22:45", "22:50", "23:00", "23:05", "23:10", "23:15", "23:20", "23:30", "23:40", "23:45", "23:50"];

    constructor(option = {}) {
        super(option);
        if (option.tsunamisocket) {
            this.tsunamisocket = option.tsunamisocket;
        }
        if (option.tsunamisocketlink) {
            this.tsunamisocketlink = option.tsunamisocketlink;
        }
        if (option.user) {
            this.user = option.user;
        }
        if (option.image) {
            this.imageEngine = option.image;
        }
        if (option.MasterSoundsContext) {
            if (option.masterAudioWorklet) {
                this.soundEngine = new Studio({
                    AudioElement: document.getElementById("TFradioPlayer"),
                    MasterSoundsContext: option.MasterSoundsContext,
                    masterAudioWorklet: option.masterAudioWorklet
                });
            } else {
                this.soundEngine = new Studio({
                    AudioElement: document.getElementById("TFradioPlayer"),
                    MasterSoundsContext: option.MasterSoundsContext
                });
            }
        } else {
            //const SoundsContext = new (window.AudioContext || window.webkitAudioContext)();
            this.soundEngine = new Studio({
                AudioElement: document.getElementById("TFradioPlayer")
            });
        }
        if (option.video) {
            this.videoEngine = option.video;
        }
        if (option.game) {
            this.game = option.game;
        }
        if (option.AudioTitle) {
            this.audioTitle = option.AudioTitle;
        }
        if (option.AudioButtonSpot) {
            this.audioSystem = option.AudioButtonSpot;
        }
        if (option.AudioPrevious) {
            this.audioLast = option.AudioPrevious;
        }
        if (option.AudioOver) {
            this.audioRestart = option.AudioOver;
        }
        if (option.AudioStart) {
            this.audioStart = option.AudioStart;
        }
        if (option.AudioSkip) {
            this.audioSkip = option.AudioSkip;
        }
        if (option.site) {
            this.site = option.site;
        }
        if (option.iframe) {
            this.iframe = option.iframe;
        }
        if (option.worker) {
            this.worker = option.worker;
        }
        if (option.sharedWorker) {
            this.sharedWorker = option.sharedWorker;
        }
        this.paypalRegularElement = document.getElementById(``);
        this.paypalVipElement = document.getElementById(``);
        this.paypalTeamElement = document.getElementById(``);
        const load = async (src) => {
            const img = new Image();
            img.src = src;
            await img.decode();
            return createImageBitmap(img);
        };

        this.assetsReady = Promise.all(
            ["stickman", "ackmaHawk", "Halu"].map(async (name) => {
                if (option[name]) {
                    this[name] = option[name];
                    return;
                }
                this[name] = this[name] || {};
                const [sprite, bg] = await Promise.all([
                    load("./standingNwalking2400.png"),
                    load("./Tsunami Flow Logo.png")
                ]);
                this[name].sprite = sprite;
                this[name].battleBackground = bg;
            })
        );
    }
    log(msg) {
        iz
        let logBox = this.find(element); //"TFthought"
        if (!logBox) return;

        logBox.innerText += msg + "\n";
        logBox.scrollTop = logBox.scrollHeight;
    }
    find(elem, frame = null) {
        const doc = frame?.contentDocument ?? document;
        return doc?.getElementById(elem) ?? null;
    }

    emit(event, data) {
        (this.listeners[event] || []).forEach((fn) => {
            try {
                fn(data);
            } catch (error) {
                console.error(`Error occurred while emitting event "${event}":`, error);
            }
        });
    }
    _storeDomListener(id, el, handler, eventType) {
        if (!this.domListeners.has(id)) {
            this.domListeners.set(id, []);
        }

        this.domListeners.get(id).push({
            el,
            handler,
            eventType
        });
    }
    removeEventListener(event, callback) {
        if (!this.listeners[event]) return;
        this.listeners[event] = this.listeners[event].filter(fn => fn !== callback);
    }

    onMe(id, eventName, callback = null, preventDefault = false, iframe = null) {
        const el = this.find(id, iframe);

        if (!el) {
            console.warn(`Element not found: ${id}`);
            return;
        }

        this.off(id);

        const isForm = el.tagName === "FORM";

        const isSubmitButton =
            (el.tagName === "BUTTON" && el.type === "submit") ||
            (el.tagName === "INPUT" &&
                ["submit", "image"].includes(el.type));

        const runHandler = (event) => {
            if (isForm || isSubmitButton || preventDefault) {
                event.preventDefault();
            }

            const payload = {
                event,
                element: el,
                type: event.type
            };

            if (typeof callback === "function") {
                callback(payload);
            }

            this.emit(id, payload);
        };

        el.addEventListener(eventName, runHandler);

        this._storeDomListener(
            id,
            el,
            runHandler,
            eventName
        );
    }

    toWorkerData(value, seen = new Map()) {
        if (typeof value === "function" || typeof value === "symbol") return undefined;
        if (typeof Node !== "undefined" && value instanceof Node) return undefined;

        const isArray = Array.isArray(value);
        const isObject = Object.prototype.toString.call(value) === "[object Object]";
        if (!isArray && !isObject) return value; // numbers, strings, ImageBitmap, etc.

        if (seen.has(value)) return seen.get(value);
        const copy = isArray ? [] : {};
        seen.set(value, copy);
        for (const key of Object.keys(value)) {
            copy[key] = this.toWorkerData(value[key], seen);
        }
        return copy;
    }
    onIframeEvent(event) {
        switch (event) {
            case "load":

                break;
        }
    }
    onClipboard(id, eventName, type = "copy", preventDefault = false, iframe = null) {
        let el = this.find(id, iframe);
        if (!el) return;

        const validEvents = ["copy", "cut", "paste"];
        if (!validEvents.includes(type)) {
            console.warn(`Invalid clipboard event: ${type}`);
            return;
        }

        const handler = (event) => {
            if (preventDefault) {
                event.preventDefault();
            }

            this.emit(eventName, {
                event,
                element: el,
                type,
                clipboardData: event.clipboardData
            });
        };

        el.addEventListener(type, handler);

        this._storeDomListener(id, el, handler, type);
    }
    off(id) {
        const entries = this.domListeners.get(id);
        if (!entries) return;

        entries.forEach(({ el, handler, eventType }) => {
            el.removeEventListener(eventType, handler);
        });

        this.domListeners.delete(id);
    }
    async loadNavSource(src) {
        if (!this.iframe?.frame || !src) {
            throw new Error("Iframe or navigation source is missing.");
        }

        const frame = this.iframe.frame;

        return new Promise((resolve, reject) => {
            const cleanup = () => {
                frame.removeEventListener("load", onLoad);
                frame.removeEventListener("error", onError);
            };

            const onLoad = () => {
                cleanup();
                this.iframe.MenuSwitch(frame);
                resolve();
            };

            const onError = () => {
                cleanup();
                reject(new Error(`Failed to load iframe: ${src}`));
            };

            frame.addEventListener("load", onLoad, { once: true });
            frame.addEventListener("error", onError, { once: true });

            frame.src = src;
        });
    }
    bindHeader() {

    }
    bindNavBar() {
        // navigation menu
        this.onMe("tfRoster", "click", async () => {
            //i have a function for this already.
            await this.switchmaincontent("iframe", "Iframe/Pages/roster.html");

        });
        this.onMe("tfNews", "click", async () => {
            await this.switchmaincontent("iframe", "Iframe/Pages/news.html");
        });

        this.onMe("tfCompetitions", "click", async () => {
            let decision = "race against the universe"; //this.find("tfCompetitions").value
            this.stickman.type = "player"; // sprite
            if (this.currentMainElement === this.mainCanvas && this.mainOffscreenCanvas !== null) {
                let msgok = this.tycadome(
                    "tycadome-guest" + Date.now(),
                    "game",
                    "start.game",
                    {
                        source: "web",
                        target: "device:web-001",
                        worker: "world"
                    },
                    {
                        status: "pending",
                        priority: "low"
                    },
                    "async",
                    {
                        system: decision,
                    },
                );
                this.worker.postMessage(msgok, msgok.transfers);
            } else {
                await this.switchmaincontent("canvas");

                let msgok = this.tycadome(
                    "tycadome-guest" + Date.now(),
                    "game",
                    "start.game",
                    {
                        source: "web",
                        target: "device:web-001",
                        worker: "world"
                    },
                    {
                        status: "pending",
                        priority: "low"
                    },
                    "async",
                    {
                        system: decision,
                    },
                );
                this.worker.postMessage(msgok, msgok.transfers);
            }
        });

        this.onMe("tfNetwork", "change", async () => {
            let playlist = {
                Music: {
                    studio_sessions: "PLyt4VU_WgIQOqaIEGXD0dNTddI0BRyCMx",
                    videos: "PLyt4VU_WgIQM_8UE1n3H03ymT8IAAg6SU",
                },
                Live: "Iframe/Pages/news.html",
                Tv: "Iframe/Pages/tfNetwork.html",
                documentary: {
                    all: "",
                    case_study: "PLyt4VU_WgIQPtl62SJ0lX6U4SwdTsR-rU"
                },
                Video_Games: {
                    all: "PLyt4VU_WgIQOquMVvzdZlUakV3jmO9Y0A",
                    skyrim: "PLyt4VU_WgIQNw20PRrK98BC0g-2Zuq434",
                    project_nimbus: "PLyt4VU_WgIQMyJAW3qitfWOgr9Fvtwsd_",
                    devil_may_cry: {
                        1: "1.html",
                        2: "2.html",
                        3: "3.html",
                        4: "4.html",
                        5: "PLyt4VU_WgIQMs8lH7FR4jS0xZCqSkFY7R"
                    },
                    lord_of_the_rings: {
                        shadow_of_mordor: "",
                        shadow_of_war: "PLyt4VU_WgIQOOM5XVo0FZqm4In3N3rJEP"
                    },
                    watchdogs: {
                        1: "",
                        2: "",
                        Legion: "PLyt4VU_WgIQPRMHCLTKdzyYkBKCJ6t3QA"
                    },
                    legend_of_the_dragoon: "PLyt4VU_WgIQM1z_4fItJGGDGgKb9nPN4H",
                    dark_souls: {
                        1: "",
                        2: "",
                        3: "",
                    },
                    elden_ring: "PLyt4VU_WgIQMIC9i6Zwzf_nKsssiZMn2m",
                    kindom_deliverance: {
                        1: "PLyt4VU_WgIQM6LT2E1xVDaMK40_eTvURq",
                        2: ""
                    }
                },
                Movies: "movies.html",
                Podcast: "podcast.html"
            };
            console.log(this.find("tfNetwork").value);
            switch (this.find("tfNetwork").value) {
                case "Live":
                    await this.switchmaincontent("iframe", playlist.live);
                    this.isItOk = true;
                    break;
                case "Studio Sessions":

                    await this.switchmaincontent("iframe", `https://www.youtube.com/embed/videoseries?list=${playlist.Music.studio_sessions}`);
                    this.isItOk = false;
                    break;
                case "Music Videos":
                    await this.switchmaincontent("iframe", `https://www.youtube.com/embed/videoseries?list=${playlist.Music.videos}`);
                    this.isItOk = false;
                    break;
                case "TV":
                    await this.switchmaincontent("iframe", `https://www.youtube.com/embed/videoseries?list=${playlist.Tv}`);
                    this.isItOk = false;
                    break;

                case "Movies":
                    await this.switchmaincontent("iframe", `https://www.youtube.com/embed/videoseries?list=${playlist.Movies}`);
                    this.isItOk = false;
                    break;
                case "Case Study":
                    await this.switchmaincontent("iframe", `https://www.youtube.com/embed/videoseries?list=${playlist.documentary.case_study}`);
                    this.isItOk = false;
                    break;
                case "documentary":
                    await this.switchmaincontent("iframe", `https://www.youtube.com/embed/videoseries?list=${playlist.documentary.all}`);
                    this.isItOk = false;
                    break;
                case "Podcast":
                    await this.switchmaincontent("iframe", `https://www.youtube.com/embed/videoseries?list=${playlist.Podcast}`);
                    this.isItOk = false;
                    break;
                case "Video Games":
                    await this.switchmaincontent("iframe", `https://www.youtube.com/embed/videoseries?list=${playlist.Video_Games.all}`);
                    this.isItOk = false;
                    break;
                case "Kingdom Deliverance":
                    await this.switchmaincontent("iframe", `https://www.youtube.com/embed/videoseries?list=${playlist.Video_Games.kindom_deliverance[1]}`);
                    break;

                case "Elden Ring":
                    await this.switchmaincontent("iframe", `https://www.youtube.com/embed/videoseries?list=${playlist.Video_Games.Elden_Ring}`);
                    break;

                case "Watchdogs Legion":
                    await this.switchmaincontent("iframe", `https://www.youtube.com/embed/videoseries?list=${playlist.Video_Games.watchdogs.Legion}`);
                    break;
                case "Lord of the Rings: Middle Earth Shadow Of War":
                    await this.switchmaincontent("iframe", `https://www.youtube.com/embed/videoseries?list=${playlist.Video_Games.lord_of_the_rings.shadow_of_war}`);
                    break;
                case "Devil May Cry V":
                    await this.switchmaincontent("iframe", `https://www.youtube.com/embed/videoseries?list=${playlist.Video_Games.devil_may_cry[5]}`);
                    break;
                case "Project Nimbus":
                    await this.switchmaincontent("iframe", `https://www.youtube.com/embed/videoseries?list=${playlist.Video_Games.project_nimbus}`);
                    break;
                case "Skyrim":
                    await this.switchmaincontent("iframe", `https://www.youtube.com/embed/videoseries?list=${playlist.Video_Games.skyrim}`);
                    break;
                default:
                    await this.switchmaincontent("iframe", playlist.Live);
                    this.isItOk = false;
                    break;
            };
        });

        this.onMe("tfCommunity", "change", async () => {
            switch (this.find("tfCommunity").value) {
                case "Profile":
                    await this.switchmaincontent("canvas");
                    break;
                case "Community":
                    await this.switchmaincontent("canvas");
                    break;
                case "Settings":
                    await this.switchmaincontent("canvas");
                    break;
                case "Video Studio":
                    await this.switchmaincontent("iframe", "Iframe/Pages/Community.html");
                    break;
                case "Audio Studio":
                    await this.switchmaincontent("canvas");
                    break;
                case "Real.Estate":
                case "Unoffical Real Estate Tests":
                    await this.switchmaincontent("iframe", "Iframe/Js/Community/Test/Real Estate/Programs/index.html");
                    break;
                default:
                    await this.switchmaincontent("canvas");
                    break;
            }
        });

        this.onMe("NavLoginButton", "submit", () => {
            this.user.login();
        });
    }
    async switchmaincontent(type, src = null) {
        switch (type) {
            case "iframe":
                this.mainCanvas.replaceWith(this.iframe.frame);
                this.currentMainElement = this.iframe.frame;
                await this.loadNavSource(src);
                break;
            case "canvas":
                this.iframe.frame.replaceWith(this.mainCanvas);
                this.currentMainElement = this.mainCanvas;
            default:
                break;

        }
    }
    async bindPayments() {
        await this.user.initMoney().then(() => {
            this.user.mountCard("UniqueOriginal");
            this.user.mountCard("SubscribeUsers");
            this.user.mountCard("TfDonation"); //div
        });
        const emailInput = this.userFields?.tfEM || this.find("TfEmail");

        this.onMe("UniqueOriginalBtn", "click", async () => {
            const email = emailInput?.value || null;
            try {
                const result = await this.user.donate(20, 'usd', true, email); // $20 item
                if (result.payment && result.payment.status === 'succeeded') {
                    alert("Purchase successful! Thank you.");
                    // Optionally, you can trigger your order fulfillment logic here
                }
            } catch (err) {
                alert("Purchase failed: " + err.message);
            }
        });

        this.onMe("SubscribeUsers", "click", async () => {
            const email = emailInput?.value || null;
            const priceId = "price_123456789"; // Stripe Price ID for subscription
            try {
                const result = await this.user.subscribe(email, priceId, true);
                if (result.status === 'success') {
                    alert("Subscription successful!");
                } else if (result.payment && result.payment.status === 'succeeded') {
                    alert("Subscription payment successful!");
                }
            } catch (err) {
                alert("Subscription failed: " + err.message);
            }
        });

        this.onMe("TfDonateBtn", "click", async () => {
            const email = this.userFields?.tfEM?.value ||
                this.find("TfEmail")?.value ||
                null;

            try {
                const result = await this.user.donate(10, 'usd', true, email); // $10 donation
                if (result.paymentIntent && result.paymentIntent.status === 'succeeded') {
                    alert("Donation successful! Thank you.");
                }
            } catch (err) {
                alert("Donation failed: " + err.message);
            }
        }
        );
    }
    bindUsers() {
        this.userFields = {
            tfFN: this.find("TfFirstName", null),
            tfLN: this.find("TfLastName", null),
            tfNN: this.find("TfNickName", null),
            tfGen: this.find("TfGender", null),
            tfEM: this.find("TfEmail", null),
            tfBirth: this.find("TfBirthday", null),
            tfUN: this.find("TFuserName", null),
            tfPsw: this.find("TFpassword", null),
            tfMembershipLevel: this.find("TFMembershipLevel", null),
        };
        this.extraFields = {
            ChineseZodiacSign: this.find("ChineseZodiacSign"),
            WesternZodiacSign: this.find("WesternZodiacSign"),
            SpiritAnimal: this.find("SpiritAnimal"),
            CelticTreeZodiacSign: this.find("CelticTreeZodiacSign"),
            NativeAmericanZodiacSign: this.find("NativeAmericanZodiacSign"),
            VedicAstrologySign: this.find("VedicAstrologySign"),
            GuardianAngel: this.find("GuardianAngel"),
            ChineseElement: this.find("ChineseElement"),
            EyeColorMeaning: this.find("EyeColorMeaning"),
            GreekMythologyArchetype: this.find("GreekMythologyArchetype"),
            NorseMythologyPatronDeity: this.find("NorseMythologyPatronDeity"),
            EgyptianZodiacSign: this.find("EgyptianZodiacSign"),
            MayanZodiacSign: this.find("MayanZodiacSign"),
            LoveLanguage: this.find("LoveLanguage"),
            Birthstone: this.find("Birthstone"),
            BirthFlower: this.find("BirthFlower"),
            BloodType: this.find("BloodType"),
            AttachmentStyle: this.find("AttachmentStyle"),
            CharismaType: this.find("CharismaType"),
            BusinessPersonality: this.find("BusinessPersonality"),
            DISC: this.find("DISC"),
            SocionicsType: this.find("SocionicsType"),
            LearningStyle: this.find("LearningStyle"),
            FinancialPersonalityType: this.find("FinancialPersonalityType"),
            PrimaryMotivationStyle: this.find("PrimaryMotivationStyle"),
            CreativeStyle: this.find("CreativeStyle"),
            ConflictManagementStyle: this.find("ConflictManagementStyle"),
            TeamRolePreference: this.find("TeamRolePreference")
        };
        this.membershipSelect = this.find("TFMembershipLevel");
        this.membershipCostEl = this.find("membershipCost");
        this.paymentTypeEl = this.find("paymentType");
        this.hiddenMC = this.find("hiddenMC");
        this.hiddenPT = this.find("hiddenPT");
        this.sections = {
            free: this.find("freeLevelInputs"),
            regular: this.find("regularLevelInputs"),
            vip: this.find("vipLevelInputs"),
            team: this.find("teamLevelInputs"),
            address: this.find("AddressDetailsSubscribers"), // if present
            costInfo: this.find("membershipCostInfo"),
        };
        this.chatBox = this.find("TFthought");
        this.chatInput = this.find("TFthoughtsNow");
        this.onMe("TFMembershipLevel", "click", async () => {
            this.user.updateMembership(this.membershipSelect, this.sections, this.membershipCostEl, this.paymentTypeEl, this.hiddenMC, this.hiddenPT);
        }, true, null);
        this.onMe("SubscribeUsersSubmit", "submit", async () => {

            this.user.requestWorld(
                "POST",
                false,
                this.tycadome(
                    this.userFields.tfUN.value,
                    "community",
                    "user.signup",
                    {
                        worker: "none"
                    },
                    {
                        priority: "low"
                    },
                    "async",
                    {
                        system: "",
                        message: "",
                        error: "",
                        membership: this.membershipSelect,
                        membershipcost: this.membershipCostEl.innerHTML,
                        form: this.user.signup(
                            this.userFields,
                            this.extraFields
                        )
                    }
                ),
                {
                    "X-Request-Type": "user-signup"
                },
                "xml"
            );
        }, true, null);

        this.user.chatInput = this.find("TFthoughtsNow")
        this.onMe("LiveStreamChat", "click", async () => {
            this.sendMessage();
        }, true, null);
        this.onMe("TFthoughtsNow", "keydown", async (e) => {
            if (e.key === "Enter") {
                this.sendMessage();
            };
        })
    }

    async addVideoToBin(file) {
        const id = crypto.randomUUID();
        const url = URL.createObjectURL(file);

        this.mediaBin.videos[id] = {
            id,
            type: "video",
            url,
            created: Date.now()
        };

        return id;
    }

    async playFromBin(id) {
        const item = this.mediaBin.videos[id];
        if (!item) return;
        await this.videoEngine.startMediaSource("video", item.url);
    }

    removeFromBin(id) {
        const item = this.mediaBin.videos[id];
        if (!item) return;

        URL.revokeObjectURL(item.url);
        delete this.mediaBin.videos[id];
    }

    listBinVideos() {
        return Object.values(this.mediaBin.videos)
            .sort((a, b) => b.created - a.created);
    }
    updateRadioState() {
        if (!this.radiodock || !this.radiotoggle) return;
        this.radiocollapsed = this.radiodock.classList.contains("collapsed");
        this.radiotoggle.textContent = this.radiocollapsed ? "▼" : "▲";
    }
    toggleRadioDock() {
        if (!this.radiodock) return;
        this.radiodock.classList.toggle("collapsed");
        this.updateRadioState();
    }
    RadioReady() {
        this.audioTitle.innerHTML = "Welcome to TFN Radio";

        this.audioLast.id = "TFradioPreviousButton";
        this.audioLast.innerHTML = "Previous";
        this.audioTitle.appendChild(this.audioLast);

        this.audioRestart.id = "TFRadioRestartButton";
        this.audioRestart.innerHTML = "Restart";
        this.audioTitle.appendChild(this.audioRestart);

        this.audioStart.id = "TFradioButton";
        this.audioStart.innerHTML = "Start Radio";
        this.audioTitle.appendChild(this.audioStart);

        this.audioSkip.id = "TFradioSkipButton";
        this.audioSkip.innerHTML = "Next";
        this.audioTitle.appendChild(this.audioSkip);

        this.onMe("TFradioPreviousButton", "click", () => {
            this.soundEngine.previousSong();
        });

        this.onMe("TFRadioRestartButton", "click", () => {
            this.soundEngine.AudioElement.currentTime = 0;
            this.soundEngine.startMusic();
            this.audioStart.innerHTML = "Pause Tsunami Radio";
        });

        this.onMe("TFradioButton", "click", () => {
            if (this.soundEngine.AudioElement.paused) {
                this.soundEngine.playAudio();
                this.audioStart.innerHTML = "Pause Tsunami Radio";
            } else {
                this.soundEngine.stopMusic();
                this.audioStart.innerHTML = "Play Tsunami Radio";
            }
        });

        this.onMe("TFradioSkipButton", "click", () => {
            this.soundEngine.AudioElement.removeAttribute("src");;
        });
    }
    bindAudio() {
        this.soundEngine.initAudioContext(this.worker, this.soundEngine.AudioElement, { type: "radio", element: "audio" }, "audio");
        this.soundEngine.RadioEventListeners(this.worker, this.soundEngine.MasterSoundsContext);
        if (this.soundEngine.AudioElement.src === "" || this.soundEngine.AudioElement.src === null || this.soundEngine.AudioElement.src === undefined) {
            this.soundEngine.loadaudio(this.soundEngine.AudioFile(null));
        }
    }
    updateInput(action, isDown) {
        const previous = this.inputStates.get(action) || "idle";

        let current;

        if (isDown) {
            current = previous === "idle" ||
                previous === "released"
                ? "pressed"
                : "held";
        } else {
            current = previous === "pressed" ||
                previous === "held"
                ? "released"
                : "idle";
        }

        this.inputStates.set(action, current);

        return current;
    }
    releaseAllInputs() {
        for (const action of this.inputStates.keys()) this.releaseInput(action);
    }
    releaseInput(action, key = null) {
        const state = this.inputStates.get(action);

        if (state !== "pressed" && state !== "held") {
            return;
        }

        clearTimeout(this.holdTimers?.get(action));

        this.sendInput(
            action,
            this.updateInput(action, false),
            key
        );

        this.sendInput(
            action,
            this.updateInput(action, false),
            key
        );

        this.holdTimers?.delete(action);
    }
    sendInput(action, buttonState, key) {
        const message = this.tycadome(
            "videogamemishuba",
            "game",
            "controller.input",
            { source: "web", target: "device:web-001", worker: "world" },
            { status: "pending", priority: "low" },
            "async",
            {
                system: "homepage", ai: false, user: true,
                source: "keyboard", controller: "pc",
                action, buttonState, key,
                timestamp: performance.now()
            }
        );
        this.worker?.postMessage(message);
        if (this.tsunamisocket?.readyState === WebSocket.OPEN) {
            this.tsunamisocket.send(JSON.stringify(message));
        }
    }
    gameController() {
        /*
        this.TsunamiLeftTrigger = document.createElement("button");
        this.TsunamiLeftTrigger.innerHTML = "LEFT TRIGGER";
        this.mainCanvas.insertBefore(this.TsunamiLeftTrigger, element.childNodes[1]);

        this.TsunamiRightTrigger = document.createElement("button");
        this.TsunamiRightTrigger.innerHTML = "RIGHT TRIGGER";
        this.mainCanvas.insertBefore(this.TsunamiRightTrigger, element.childNodes[0]);

        this.TsunamiLeftBumber = document.createElement("button");
        this.TsunamiLeftBumber.innerHTML = "LEFT BUMPER";
        this.mainCanvas.insertBefore(this.TsunamiLeftBumber, element.childNodes[3]);

        this.TsunamiRightBumber = document.createElement("button");
        this.TsunamiRightBumber.innerHTML = "RIGHT BUMPER";
        this.mainCanvas.insertBefore(this.TsunamiRightBumber, element.childNodes[2]);

        this.dpadUp = document.createElement("button");
        this.dpadUp.innerHTML = "Up";
        this.mainCanvas.insertBefore(this.dpadUp, element.childNodes[0]);

        this.dpadUp = document.createElement("button");
        this.dpadUp.innerHTML = "Up";
        this.mainCanvas.insertBefore(this.dpadUp, element.childNodes[0]);

        this.TsunamiGameSelect = document.createElement("button");
        this.TsunamiGameSelect.innerHTML = "SELECT";
        this.mainCanvas.insertBefore(this.TsunamiGameSelect, element.childNodes[1]);

        this.TsunamiGameStart = document.createElement("button");
        this.TsunamiGameStart.innerHTML = "START";
        this.mainCanvas.insertBefore(this.TsunamiGameStart, element.childNodes[2]);

        this.TsunamiMove2 = document.createElement("button");
        this.TsunamiMove2.innerHTML = "LEFT";
        this.mainCanvas.insertBefore(this.TsunamiMove2, element.childNodes[3]);

        this.dpadLeft = document.createElement("button");
        this.dpadLeft.innerHTML = "LEFT";
        this.mainCanvas.insertBefore(this.dpadLeft, element.childNodes[4]);

        this.dpadRight = document.createElement("button");
        this.dpadRight.innerHTML = "RIGHT";
        this.mainCanvas.insertBefore(this.dpadRight, element.childNodes[5]);

        this.TsunamiControllerPadScreenLeft = document.createElement("button");
        this.TsunamiControllerPadScreenLeft.innerHTML = "CONTROLLER";
        this.mainCanvas.insertBefore(this.TsunamiControllerPadScreenLeft, element.childNodes[6]);

        this.TsunamiControllerPadScreenRight = document.createElement("button");
        this.TsunamiControllerPadScreenRight.innerHTML = "CONTROLLER";
        this.mainCanvas.insertBefore(this.TsunamiControllerPadScreenRight, element.childNodes[7]);

        this.TsunamiMove1= document.createElement("button");
        this.TsunamiMove1.innerHTML = "LEFT";
        this.mainCanvas.insertBefore(this.TsunamiMove1, element.childNodes[8]);

        this.TsunamiMove4 = document.createElement("button");
        this.TsunamiMove4.innerHTML = "LEFT";
        this.mainCanvas.insertBefore(this.TsunamiMove4, element.childNodes[9]);

        this.dpadDown = document.createElement("button");
        this.dpadDown.innerHTML = "Down";
        this.mainCanvas.insertBefore(this.dpadDown, element.childNodes[10]);

        this.TsunamiMove3 = document.createElement("button");
        this.TsunamiMove3.innerHTML = "LEFT";
        this.mainCanvas.insertBefore(this.TsunamiMove3, element.childNodes[11]);

        This.TsunamiStickLeft = document.createElement("button");
        This.TsunamiStickLeft.innerHTML = "LEFT";
        this.mainCanvas.insertBefore(This.TsunamiStickLeft, element.childNodes[12]);

        This.TsunamiStickRight = document.createElement("button");
        This.TsunamiStickRight.innerHTML = "RIGHT";
        this.mainCanvas.insertBefore(This.TsunamiStickRight, element.childNodes[13]);
        */
    }
    gameMouse(event) {
        this.worker.postMessage(this.tycadome(
            "videogame" + "mishuba",
            "input",
            tsu,
            {
                source: "web",
                target: "device:web-001",
                worker: "world"
            },
            {
                status: "pending",
                priority: "low"
            },
            "async",
            {
                system: "videogame",
                game: "mishuba",
                type: "input",
                source: "pointer",
                controller: "touch",
                action: "move",
                state: "active",
                pointer: {
                    x: event.offsetX,
                    y: event.offsetY,
                    pressure: event.pressure,
                    tiltX: event.tiltX,
                    tiltY: event.tiltY,
                    twist: event.twist,
                    buttons: event.buttons,
                    pointerId: event.pointerId,
                    primary: event.isPrimary
                }
            }
        ));

    }
    gameTouch(event) {
        event.pressure;
        event.tiltY;
        event.tiltX;
    }
    gamePencil(event) {
        event.pressure;
        event.tiltY;
        event.tiltX;
        event.twist;
    }
    gamePointer(event) {
        switch (event.pointerType) {
            case "mouse":

                break;

            case "touch":
                this.gameTouch(event);
                break;

            case "pen":
                this.gamePencil(event);
                break
            default:

                break;

        }
    }
    gameKeyboard(event) {
        const keymap = {
            "2": "leftTrigger", "3": "leftBumper", "8": "rightBumper", "9": "rightTrigger",
            w: "up", x: "down", a: "left", d: "right", r: "select", y: "start",
            j: "move1", i: "move2", m: "move3", l: "move4", c: "padLeft", n: "padRight"
        };
        const key = event.key.toLowerCase();
        const action = keymap[key];
        if (!action) return;
        event.preventDefault();

        if (event.type === "keyup") return this.releaseInput(action, key);
        if (event.repeat) return;

        this.sendInput(action, this.updateInput(action, true), key); // pressed
        this.holdTimers ??= new Map();
        clearTimeout(this.holdTimers.get(action));
        this.holdTimers.set(action, setTimeout(() => {
            this.sendInput(action, this.updateInput(action, true), key); // held
        }, 300));
    }
    bindVideoGame() {
        if (this.gameBound) return;
        this.gameBound = true; this.mainSection.addEventListener("pointerenter", async (event) => {
            this.mainSection.setPointerCapture(event.pointerId);
            console.log(`Pointer enter at ${event.offsetX} ${event.offsetY}, ${event.pressure}, ${event.width}, ${event.height}, ${event.isPrimary}`);
            this.TsunamiKeyboard = true;
            this.gamePointer(event);
        }); //enable game controls

        window.addEventListener("keydown", (e) => {
            if (this.TsunamiKeyboard && !e.target.closest?.("input, textarea, select")) {
                this.gameKeyboard(e);
            }
        });
        window.addEventListener("keyup", (e) => this.gameKeyboard(e));
        this.mainSection.addEventListener("pointerover", async (event) => {
            this.TsunamiKeyboard = true;
            this.gamePointer(event); //game movement think mouse 1st.
        }); //movement game controls

        this.mainSection.addEventListener("pointerdown", async (event) => {

            this.gamePointer(event);
        });  // shoot

        this.mainSection.addEventListener("pointerup", async (event) => {

            this.gamePointer(event);
        }); /// stop shoot

        this.mainSection.addEventListener("pointerout", async () => {
            this.TsunamiKeyboard = false;

        }); //

        this.mainSection.addEventListener("pointerleave", async (event) => {
            this.mainSection.releasePointerCapture(event.pointerId);
            this.TsunamiKeyboard = false;
        }); //disable game controls

        this.mainSection.addEventListener("pointercancel", async () => {
            this.TsunamiKeyboard = false;
        }); //enable game controls
    }

    bindVidSystem() {
        if (this.videoEngine._videoBound === true) {

            return;
        } else {
            this.onMe("TfControlShit", "click", async (e) => {
                if (this.buttonPressed === true) {
                    this.find("TfControlShit", this.iframe.frame).innerHTML = "Press to disable button controls";
                    //disable all buttons.
                    //---- do it here


                    //this.buttonPressed = "alse";
                    return;
                } else {
                    const VideoCanvas = this.find("TFcanvas", this.iframe.frame);
                    const VideoOffscreenCanvas = VideoCanvas.transferControlToOffscreen();
                    const videoElement = this.find("TsunamiFlowVideoStuff", this.iframe.frame);
                    this.videoEngine.videoElement = videoElement;

                    try {
                        this.worker.postMessage(
                            this.tycadome(
                                "tycadome-guest" + Date.now(),
                                "canvas",
                                "load.video.canvas",
                                {
                                    source: "web",
                                    target: "device:web-001",
                                    worker: "video"
                                },
                                {
                                    status: "pending",
                                    priority: "low"
                                },
                                "async",
                                {
                                    system: "loading",
                                    canvas: VideoOffscreenCanvas,
                                },
                                [
                                    VideoOffscreenCanvas
                                ]
                            ),
                            [VideoOffscreenCanvas]);
                    } catch (err) {
                        console.error(err);
                    } finally {

                    }

                    const sounds = {
                        crowd: new Audio("https://radio.tsunamiflow.club/Sound Effects/Live/Applause Crowd Cheering sound effect.mp3"),
                        bomb: new Audio("https://radio.tsunamiflow.club/Sound Effects/Live/The sound of a bomb blast Sound Effect   ((HD)).mp3"),
                        gun: new Audio(""),
                        laugh: new Audio("https://radio.tsunamiflow.club/Sound Effects/Live/Big Crowd Laughing Sound Effect.mp3"),
                        intro: new Audio("https://actions.google.com/sounds/v1/cartoon/cartoon_cowbell.ogg"),
                        hellnah: new Audio("https://radio.tsunamiflow.club/Sound Effects/Live/Oh my god, Oh hell nah - Meme Sound Effect.mp3"),
                        shock: new Audio("https://radio.tsunamiflow.club/Sound Effects/Live/I cant believe youve done this (Full Facepunch Meme) - Sound Effect for editing.mp3"),
                        wtf: new Audio("https://radio.tsunamiflow.club/Sound Effects/Live/The sound of a bomb blast Sound Effect   ((HD)).mp3"),
                        other: new Audio("https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg")
                    };

                    const fxSources = {};

                    for (const key in sounds) fxSources[key] = this.soundEngine.initAudioContext(this.worker, sounds[key], { type: "video", element: "audio" }, "video");


                    //webcam
                    this.onMe("TfStartShit", "click", async () => {
                        if (!this.videoEngine.webcamstream) {
                            try {
                                await this.videoEngine.startwebcam(this.worker);
                                this.soundEngine.initAudioContext(this.worker, this.videoEngine.webcamaudioTrack, {
                                    type: "webcam",
                                    element: "window"
                                }, "webcam");

                                this.worker.postMessage(this.tycadome(
                                    "guest-video",
                                    "video",
                                    "video.processor",
                                    {
                                        worker: "video",

                                    },
                                    {
                                        status: "working",
                                        priority: "",

                                    },
                                    "async",
                                    {
                                        video: this.videoEngine.VideoReader,
                                        message: "sending video rame",
                                        error: "none",
                                        ctx: "2d"
                                    },
                                    [this.videoEngine.VideoReader]
                                ), [this.videoEngine.VideoReader]);
                            } catch (err) {
                                console.error("Webcam start failed:", err);
                            }
                        }
                    }, false, this.iframe.frame);
                    // STOP WEBCAM
                    this.onMe("TfStopShit", "click", () => {
                        this.videoEngine.stopwebcam();
                    }, false, this.iframe.frame);

                    this.onMe("RemoveCameraStream", "click", async () => {
                        this.videoEngine.detachVideoStream();
                    }, false, this.iframe.frame);

                    this.onMe("crowdclapping", "click", async () => {
                        sounds.crowd.play();
                    }, false, this.iframe.frame);

                    this.onMe("tsunamibomb", "click", async () => {
                        sounds.bomb.play();
                    }, false, this.iframe.frame);

                    this.onMe("tsunamigun", "click", async () => {
                        sounds.gun.play();
                    }, false, this.iframe.frame);

                    this.onMe("tsunamiLaugh", "click", async () => {
                        sounds.laugh.play();
                    }, false, this.iframe.frame);

                    this.onMe("randomIntro", "click", async () => {
                        sounds.intro.play();
                    }, false, this.iframe.frame);

                    this.onMe("hellNah", "click", async () => {
                        sounds.hellnah.play();
                    }, false, this.iframe.frame);

                    this.onMe("shocking", "click", async () => {
                        sounds.shock.play();
                    }, false, this.iframe.frame);

                    this.onMe("wtf", "click", async () => {
                        sounds.wtf.play();
                    }, false, this.iframe.frame);

                    this.onMe("OtherSounds", "click", async () => {
                        sounds.other.play();
                    }, false, this.iframe.frame);

                    this.onMe("fileInput", "change", async (e) => {
                        const file = e.target.files[0];
                        if (file) {
                            this.soundEngine.loadaudio(URL.createObjectURL(file));
                        }
                    }, false, this.iframe.frame)

                    this.onMe("liveplaylist", "change", async ({ event }) => {
                        const file = event.target.files?.[0];

                        if (!file) return;

                        this.soundEngine.loadaudio(URL.createObjectURL(file));
                    }, false, this.iframe.frame);

                    this.onMe("TFchromaKey", "click", async () => {

                        this.videoEngine.ChooseChromaColor =
                            this.videoEngine.ColorPickerChromaKey(
                                this.find("TFchromaKey", this.iframe.frame)
                            );
                    }, false, this.iframe.frame);


                    // Use chosen CHROMA KEY
                    this.onMe("TuseFthisKeycolor", "click", async () => {
                        this.worker.postMessage(this.tycadome(
                            "guest-video",
                            "video",
                            "video.chroma.key",
                            {
                                worker: "video",
                            },
                            {
                                status: "updating",
                                priority: "low",
                            },
                            "async",
                            {
                                useChroma: true,
                                chromaColor: this.videoEngine.chooseChromaColor.value,
                                error: "none",
                                ctx: "2d"
                            }
                        ));
                    }, false, this.iframe.frame);

                    // DISABLE CHROMA KEY
                    this.onMe("rmvTFchromakey", "click", () => {
                        this.worker.postMessage(this.tycadome(
                            "guest-video",
                            "video",
                            "video.chroma.delete",
                            {
                                worker: "video",
                            },
                            {
                                status: "updating",
                                priority: "low",
                            },
                            "async",
                            {
                                useChroma: false,
                                chromaColor: this.videoEngine.chooseChromaColor.value,
                                error: "none",
                                ctx: "2d"
                            }
                        ));
                    }, false, this.iframe.frame);

                    // UPLOAD / REMOVE BACKGROUND IMAGE
                    this.onMe("TFuploadImage", "change", async (e) => {
                        const file = e.target.files[0];
                        if (file) {
                            //this.imageEngine.loadImage(URL.createObjectURL(file));
                        } else {
                            //no file or an error.
                        }
                    }, false, this.iframe.frame);

                    this.onMe("rmvTFimg", "click", async () => {
                        /// remove the image.
                    }, false, this.iframe.frame);

                    // UPLOAD / REMOVE BACKGROUND VIDEO
                    this.onMe("TFuploadVideo", "change", async (e) => {
                        //this.videoEngine.UploadVideo(e);
                    }, false, this.iframe.frame);

                    this.onMe("rmvTFvid", "click", async (e) => {
                        this.worker.postMessage(this.tycadome(
                            "guest-video",
                            "video",
                            "video.background",
                            {
                                worker: "video",
                            },
                            {
                                status: "updating",
                                priority: "low"
                            },
                            "async",
                            {
                                background: "none",
                                error: "none",
                                ctx: "2d",
                                useBackground: false
                            }
                        ));
                    }, false, this.iframe.frame);

                    this.onMe("CaptureScreen", "click", () => {
                        this.screenStream = this.videoEngine.startScreenShare();
                        this.videoEngine.attachVideoStream(this.screenStream);;
                    }, false, this.iframe.frame);

                    // START / STOP RECORDING if recorder exists
                    this.onMe("TfStartRecPlz", "click", () => {
                        this.worker.postMessage(this.tycadome(
                            "guest-video",
                            "video",
                            "video.recording.start",
                            {
                                worker: "video",
                            },
                            {
                                status: "updating",
                                priority: "low",
                            },
                            "async",
                            {
                                record: true,
                                recordVideo: this.includeVideo,
                                recordAudio: this.includeAudio,
                                fps: 30,
                                error: "none",
                                ctx: "2d"
                            }
                        ));
                    }, false, this.iframe.frame);

                    this.onMe("TfStopRecPlz", "click", () => {
                        this.worker.postMessage(this.tycadome(
                            "guest-video",
                            "video",
                            "video.recording.stop",
                            {
                                worker: "video",
                            },
                            {
                                status: "updating",
                                priority: "low",
                            },
                            "async",
                            {
                                record: true,
                                recordVideo: this.includeVideo,
                                recordAudio: this.includeAudio,
                                fps: 30,
                                error: "none",
                                ctx: "2d"
                            }
                        ));
                    }, false, this.iframe.frame);

                    this.onMe("Download Recording", "click", () => {
                        this.VideoDownload = this.videoEngine.downloadRecorder();
                        console.log(this.VideoDownload);
                    }, false, this.iframe.frame);

                    //include audio in live.
                    this.onMe("musicToggle", "click", async () => {
                        const element = this.find("musicToggle", true);
                        this.includeAudio = Boolean(element?.checked);

                    }, false, this.iframe.frame)

                    //include vid in live.
                    this.onMe("videoToggle", "click", async () => {
                        const element = this.find("videoToggle", true);
                        this.includeVideo = Boolean(element?.checked);
                    }, false, this.iframe.frame)

                    this.onMe("GoLive", "click", () => {
                        this.videoEngine.isLive = true;
                        this.liveStreamKey = this.find("streamKey", this.iframe.frame).value;
                        this.liveStreamRole = this.find("role", this.iframe.frame).value;

                        this.connectWebSocket(this.liveStreamKey, this.liveStreamRole);
                        this.worker.postMessage(this.tycadome(
                            "guest-video",
                            "video",
                            "video.live.start",
                            {
                                worker: "video",
                            },
                            {
                                status: "updating",
                                priority: "low",
                            },
                            "async",
                            {
                                goLive: {
                                    stream: this.videoEngine.isLive,
                                    key: this.liveStreamKey,
                                    role: this.liveStreamRole
                                },
                                record: {
                                    Video: this.includeVideo,
                                    Audio: this.includeAudio,
                                },
                                fps: 30,
                                error: "none",
                                ctx: "2d"
                            }
                        ));
                        /*
*/
                    }, false, this.iframe.frame);

                    this.onMe("StopLive", "click", () => {
                        this.videoEngine.isLive = false;
                        this.worker.postMessage(this.tycadome(
                            "guest-video",
                            "video",
                            "video.live.stop",
                            {
                                worker: "video",
                                source: "web",
                                target: "device:web-001",
                                layer: "tf",
                                backend: false
                            },
                            {
                                status: "updating",
                                priority: "low",
                            },
                            "async",
                            {
                                system: "none",
                                message: "none",
                                radio: {

                                    playlist: this.soundEngine.radioSchedule,
                                    file: this.soundEngine.AudioElement.src,
                                    buffer: "none"
                                },
                                goLive: {
                                    stream: this.videoEngine.isLive,
                                    key: "none",
                                    role: "guest"
                                },
                                record: {
                                    Video: this.includeVideo,
                                    Audio: this.includeAudio,
                                },
                                fps: 30,
                                error: "none",
                                ctx: "2d"
                            }
                        ));
                        if (this.reconnectTimer) {
                            clearTimeout(this.reconnectTimer);
                            this.reconnectTimer = null;
                        }

                        if (this.tsunamisocket) {
                            this.tsunamisocket.close();
                            this.tsunamisocket = null;
                        }

                        this.liveStreamKey = null;
                        this.liveStreamRole = null;
                    }, false, this.iframe.frame);
                }
                this.find("TfControlShit", this.iframe.frame).innerHTML = "Press to disable button controls";
                this.buttonPressed = true;
            }, false, this.iframe.frame);

            this.videoEngine._videoBound = true;
        }
    }
    getControllerType(gamepad) {
        const id = (gamepad.id || "").toLowerCase();

        if (
            id.includes("playstation") ||
            id.includes("dualshock") ||
            id.includes("dualsense")
        ) {
            return "playstation";
        }

        if (
            id.includes("xbox") ||
            id.includes("xinput")
        ) {
            return "xbox";
        }

        if (
            id.includes("switch") ||
            id.includes("joy-con") ||
            id.includes("pro controller")
        ) {
            return "switch";
        }

        return "generic";
    }
    gamepadHandler(event, connected) {
        const gamepad = event.gamepad;
        if (!this.game) this.game = {};
        const gamepads = navigator.getGamepads ? navigator.getGamepads() : [];

        if (connected) {
            this.game.controllerIndex = gamepad.index;
            console.log("Controller connected at index:", this.game.controllerIndex);
            this.game.controllerType = this.getControllerType(gamepad);
            console.log("Controller type detected:", this.game.controllerType);
            console.log(`Gamepad connected: ${gamepad.id} `);
        } else {
            this.game.controllerIndex = null;
            this.game.controllerType = null;
            console.log(`Gamepad disconnected: ${gamepad.id} `);
        }
    }
    aiChooseAction(state) {
        if (!this.ai) return null;
        return this.ai.chooseAction(state);
    }

    aiGetQ(state, action) {
        if (!this.ai) return 0;
        return this.ai.getQ(state, action);
    }

    aiSetQ(state, action, value) {
        if (!this.ai) return;
        return this.ai.setQ(state, action, value);
    }

    aiPredict(state) {
        if (!this.ai) return null;
        return this.ai.predict(state);
    }

    aiRemember(state, action, reward, nextState, done = false) {
        if (!this.ai) return;
        this.ai.remember({ state, action, reward, nextState, done });
    }

    aiUpdate(state, action, reward, nextState) {
        if (!this.ai) return;
        this.ai.update(state, action, reward, nextState);
    }

    async aiAction(method, ...args) {
        if (!this.worker) {
            console.warn('Worker not available for AI operation');
            return null;
        }

        const id = `ai_${++this.aiMessageId}`;

        return new Promise((resolve, reject) => {
            // Store promise handler
            this.aiWorkerPromises.set(id, { resolve, reject, method });

            // Send to worker
            this.worker.postMessage(this.user?.tycadome?.(
                id,
                'ai',
                method,
                {
                    source: 'Controller',
                    target: 'device:web-001',
                    layer: 'compute',
                    worker: 'ai'
                },
                {
                    status: 'pending',
                    priority: 'normal'
                },
                'async',
                {
                    method,
                    args,
                    result: null,
                    error: null
                }
            ) || {
                id,
                type: 'ai',
                action: method,
                meta: { source: 'maxwell', worker: 'ai' },
                state: { status: 'pending', priority: 'normal' },
                mode: 'async',
                payload: { method, args, result: null, error: null }
            });

            // Timeout safety (30 seconds)
            setTimeout(() => {
                if (this.aiWorkerPromises.has(id)) {
                    this.aiWorkerPromises.delete(id);
                    reject(new Error(`AI action "${method}" timed out`));
                }
            }, 30000);
        });
    }
    async aiKMeans(data, k = 2, iterations = 10) {
        return this.aiAction('kMeans', data, k, iterations);
    }

    // ===== SLOW OPERATIONS (async, worker thread) =====

    async aiTrainDQN(env, episodes = 1000, maxSteps = 200) {
        return this.aiAction('trainDQN', env, episodes, maxSteps);
    }

    async aiTrainStep() {
        return this.aiAction('trainStep');
    }

    aiSampleBatch() {
        if (!this.ai) return [];
        return this.ai.sampleBatch();
    }

    aiDecayEpsilon() {
        if (!this.ai) return;
        this.ai.decayEpsilon();
    }
    saveAiModel(key = 'maxwell_ai_model') {
        if (!this.ai) return;
        const json = this.ai.q ? JSON.stringify(Array.from(this.ai.q.entries())) : null;
        if (json) localStorage.setItem(key, json);
    }

    loadAiModel(key = 'maxwell_ai_model') {
        if (!this.ai) return;
        const json = localStorage.getItem(key);
        if (json) {
            try {
                this.ai.q = new Map(JSON.parse(json));
            } catch (err) {
                console.error('Load failed:', err);
            }
        }
    }

    resetAi() {
        if (!this.ai) return;
        if (typeof this.ai.reset === 'function') this.ai.reset();
        this.ai.q = new Map();
    }
    createSafeWorker(modulePath, classicPath, shared = false) {
        try {
            if (shared === false) {
                if (window.Worker) {
                    console.log("worker " + new URL(modulePath, import.meta.url) + " created.");
                    return new Worker(
                        new URL(modulePath, import.meta.url),
                        { type: "module" });

                }
            } else {
                console.log("shared worker " + new URL(modulePath, import.meta.url) + " created.");
                return new SharedWorker(
                    new URL(modulePath, import.meta.url),
                    { type: "module" }
                );

            }
        } catch (err) {
            console.warn("Module worker failed. Falling back:", err);
            if (shared === false) {
                if (window.Worker) {
                    return new Worker(classicPath);
                }
            } else {
                if (window.SharedWorker) {
                    return new SharedWorker(classicPath);
                }
            }
        }
    }
    async handleSchedule(time) {

        for (const word of this.site.WordTimes) {
            if (time === word) {
                this.TfWotd.innerHTML = this.site.WordOfTheDay(time);
            } else if (this.TfWotd.innerHTML === "") {
                this.TfWotd.innerHTML = this.site.WordOfTheDay(time);
            }

            for (const tfRT of this.soundEngine.RadioTimes) {
                if (word === tfRT && time) {
                    //this.site.WordOfTheDay(time)
                    console.log(this.soundEngine.AudioElement.src);
                    return;
                }

                if (time === tfRT) {
                    if (this.soundEngine.AudioElement.paused || this.soundEngine.AudioElement.ended) {
                        this.soundEngine.AudioNetworkState();
                    }
                } else if (this.soundEngine.AudioElement.src === "" || this.soundEngine.AudioElement.src === null || this.soundEngine.AudioElement.src === undefined) {
                    this.soundEngine.AudioNetworkState();
                }

                for (const NewTimes of this.TimerTimes) {
                    if (time === NewTimes) {
                        this.site.UpdateNews();
                    } else {
                        if (this.find("NTS").innerHTML === "") {
                            this.site.UpdateNews();
                        }
                    }
                }
            }
        }
    }
    async handleWorkerMessage(event, worker) {
        const data = event.data || {};
        const payload = data.payload || {};

        switch (data.type) {
            case "game":
                switch (data.action) {
                    case "started.game":
                        this.bindVideoGame();
                        break;
                    default:
                        break;
                }
                break;
            /*
            case "timer":
                switch (data.action) {
                    case "scheduled.timer":
                        switch (payload.system) {
                            case "Tf Schedule":
                                await this.handleSchedule(payload.time);
                                break;
                            case "Tf Time":
                                //this.site.UpdateNews();
                                this.site.requestLocation();
                                break;
                        }
                        break;
                    default:
                        this.handleSchedule(payload.time);
                        break;
                }
                break;
            */
            case 'radio':
                switch (data.action) {
                    case 'receive.radio.file':
                        this.soundEngine.initAudioContext(this.worker, this.soundEngine.AudioElement, { type: "radio", element: "audio" }, "audio");
                        this.soundEngine.loadaudio(this.soundEngine.AudioFile(event));
                        break;

                    default:
                        console.log(data);
                        break;
                }
                break;
            case "ai":
                switch (event.data.action) {
                    case "ai_result":
                        const { id, result, error } = data;
                        const handler = this.aiWorkerPromises.get(id);

                        if (!handler) return;
                        this.aiWorkerPromises.delete(id);

                        if (error) {
                            handler.reject(new Error(error));
                        } else {
                            handler.resolve(result);
                        }
                        break;
                    default:
                        const { i, res, err } = data;
                        const hand = this.aiWorkerPromises.get(i);

                        if (!hand) return;
                        this.aiWorkerPromises.delete(i);

                        if (err) {
                            hand.reject(new Error(err));
                        } else {
                            hand.resolve(res);
                        }
                        break;
                }
                break;
            default:
                if (payload.meta.worker === "media") {
                    this.soundEngine.loadaudio(this.soundEngine.AudioFile(null));;
                }
                switch (payload.system) {
                    case "error":
                        console.error("Worker error:", payload);
                        break;
                    default:
                        console.warn("Unknown message type:", data.type, "Message:", data, "payload", payload);

                        console.warn("Type:", data.type);
                        console.warn("Payload:", payload);
                        console.warn("Full Data:", data);
                        console.warn("Event:", event);

                        if (data.meta?.message) {
                            console.warn("Meta Message:", data.meta.message);
                        }

                        console.trace();

                        console.groupEnd();
                        this.handleSchedule(this.find("TFtime").innerHTML);
                        break;
                };
                break;
        };
    };

    handleError(source, error) {
        if (this.soundEngine.AudioElement.src === "") {
            this.soundEngine.initAudioContext(this.worker, this.soundEngine.AudioElement, { type: "radio", element: "audio" }, "audio");
            this.soundEngine.loadaudio(this.soundEngine.AudioFile(null));
        }
        console.error("RAW WORKER ERROR:", error);
        console.error(`[${source}]message: `, error.message);
        console.error(`[${source}]filename: `, error.filename);
        console.error(`[${source}]lineno: `, error.lineno);
        console.error(`[${source}]colno: `, error.colno);
        this.emit("error", { source, error });
    }
    connectWebSocket(key = "viewer", role = "viewer") {

        if (
            this.tsunamisocket &&
            this.tsunamisocket.readyState === WebSocket.OPEN
        ) {
            return this.tsunamisocket;
        } else {
            console.log("creating socket link.");
            this.wsUrl = `wss://world.tsunamiflow.club/ws?key=${encodeURIComponent(key)}&role=${encodeURIComponent(role)}`;
            console.log("creating socket");
            this.tsunamisocket = new WebSocket(this.wsUrl);
            this.tsunamisocket.binaryType = "arraybuffer";

            console.log("attempting to open socket");
            this.tsunamisocket.onopen = async () => {
                console.log("🌐 WebSocket connected.");
                //document.getElementById("startBtn").disabled = true;
                //document.getElementById("stopBtn").disabled = false;

                if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
            }
            this.tsunamisocket.onclose = async () => {
                console.log(`WebSocket disconnected. Reconnecting in ${this.reconnectInterval / 1000}s...`);
                console.log(`WebSocket disconnected. Reconnecting in ${this.reconnectInterval / 1000}s...`);
                //document.getElementById("startBtn").disabled = false;
                //document.getElementById("stopBtn").disabled = true;
                const key = this.liveStreamKey;
                const role = this.liveStreamRole;
                setTimeout(async () => {
                    if (this.videoEngine.isLive) {
                        this.connectWebSocket(key, role);
                    }
                }, this.reconnectInterval);
            }

            this.tsunamisocket.onerror = async (err) => {
                console.log("❌ WebSocket error: " + err);
                console.error("WebSocket error:", err);
            }
            this.tsunamisocket.onmessage = async (event) => {
                try {
                    const data = JSON.parse(event.data);
                    switch (data.type) {
                        case "welcome":
                            if (!this.chatBox) break;

                            const welcome = document.createElement("div");
                            const eml = document.createElement("em");

                            eml.textContent = data.message;
                            welcome.appendChild(eml);
                            this.chatBox.appendChild(welcome);
                            break;
                        case "chat":
                            if (!this.chatBox) return;

                            const div = document.createElement("div");

                            const strong = document.createElement("strong");
                            strong.textContent = `${data.username}: `;

                            const text = document.createTextNode(data.message);

                            div.appendChild(strong);
                            div.appendChild(text);

                            this.chatBox.appendChild(div);
                            this.chatBox.scrollTop = this.chatBox.scrollHeight;
                            break;
                        case "ffmpeg_stderr":
                            if (!this.chatBox) return;

                            const div2 = document.createElement("div");
                            div2.style.color = "#f88";

                            const em = document.createElement("em");
                            em.textContent = `FFmpeg: ${data.message}`;

                            div2.appendChild(em);
                            this.chatBox.appendChild(div2);
                            break;
                    }
                    if (this.chatBox) {
                        this.chatBox.scrollTop = this.chatBox.scrollHeight;
                    }
                } catch (e) {
                    // ignore non-JSON
                    console.error("Invalid WebSocket message:", event.data);
                }
            }
        }
    }
    sendMessage(username = "guest") {
        if (!this.chatInput || !this.tsunamisocket) {
            return;
        }

        const message = this.chatInput.value.trim();

        if (
            !message ||
            this.tsunamisocket.readyState !== WebSocket.OPEN
        ) {
            return;
        }

        this.tsunamisocket.send(JSON.stringify({ type: "chat", message: message, username: username }));
        //or
        /*socket.send(this.tycadome(
            "guest",
            "chat",
            "send.message",
            {
                worker: "shared",
                server: "backend",
                ai: true
            },
            {
                status: "working",
                priority: "low"
            },
            "async",
            {
                message: this.chatInput.value.trim(),
                username: username
            }
        ));*/
        this.chatInput.value = "";
    }
    receiveSharedWorkerMessage(e) {
        const swtf = this.tycadome(
            e.data.id || crypto.randomUUID(),
            e.data.type || "backend",
            e.data.action || "completed",
            {
                source: "shared.worker",
                layer: "backend",
                worker: "shared"
            },
            {
                status: e.data.state || "completed",
                priority: "low"
            },
            "async",
            e.data.payload || e.data
        );
        switch (e.data.type) {
            case "ws_message":
                console.log("WS:", e.data.payload);
                break;

            case "radio.play":
                //this.handleRadio(msg.data);
                break;

            default:
                break;
        }
    }

    async OnServerReady() {
        await this.user.showProducts().then(async () => {
            this.bindUsers();
            this.bindPayments();
            //this.user.bindCart();
            this.bindAudio();
            //this.connectWebSocket();
            console.log("TFN");
        }).catch(err => {
            console.error("Cart binding error:", err);
            //throw err;
        });
    }

    async initTsunamiWorkers() {
        if (typeof Worker === "undefined") {
            console.warn("No Web Worker support");
            this.soundEngine.loadaudio(this.soundEngine.AudioFile(null));
            return;
        } else {
            if (this.worker === null) {
                this.worker = this.createSafeWorker("T/Worker/WebWorker/TaskWebWorker.js", "https://www.tsunamiflow.club/JS/TFN/T/Worker/WebWorker/TaskWebWorker.js", false);

                /*
                this.worker.postMessage(this.tycadome(
                    "tycadome-guest" + Date.now(),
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
                        system: "loading"
                    }
                ));
*/
                this.worker.postMessage(
                    this.tycadome(
                        "tycadome-guest" + Date.now(),
                        "canvas",
                        "load.radio.canvas",
                        {
                            source: "web",
                            target: "device:web-001",
                            worker: "media"
                        },
                        {
                            status: "pending",
                            priority: "low"
                        },
                        "async",
                        {
                            system: "loading",
                            canvas: this.RadioOffscreenCanvas
                        },
                        [
                            this.RadioOffscreenCanvas
                        ]
                    ),
                    [this.RadioOffscreenCanvas]);
            }
            await this.assetsReady;
            const stickman = this.toWorkerData(this.stickman);
            let msgok = this.tycadome(
                "tycadome-guest" + Date.now(),
                "canvas",
                "load.game.world.canvas",
                {
                    source: "web",
                    target: "device:web-001",
                    worker: "world"
                },
                {
                    status: "pending",
                    priority: "low"
                },
                "async",
                {
                    system: "homepage",
                    canvas: this.mainOffscreenCanvas,
                    ai: stickman,
                    user: stickman
                },
                [this.mainOffscreenCanvas, stickman.sprite, stickman.battleBackground]
            );
            this.worker.postMessage(msgok, msgok.transfer);

            this.worker.onmessage = async (e) => {
                await this.handleWorkerMessage(e, this.worker);
            }
            this.worker.onerror = (e) => this.handleError(this.worker, e);

            setInterval(async () => {
                const nowtoday = new Date();
                this.TfTimeHead.innerHTML = `${nowtoday.toLocaleTimeString()}`;
                await this.handleSchedule(`${nowtoday.getHours()}:${nowtoday.getMinutes()}`);
            }, 1000);

            this.OnServerReady();

            if (this.sharedWorker === null) {
                this.sharedWorker = this.createSafeWorker("T/Worker/Shared.js", "https://www.tsunamiflow.club/JS/TFN/T/Worker/Shared.js", true);

                this.sharedWorker.port.onmessage = (e) => {
                    this.receiveSharedWorkerMessage(e);
                };

                this.sharedWorker.port.start();
            }
        }

        if (typeof EventSource === "undefined") {
            console.warn("Server Sent Events not supported");
            return;
        }
    }
    async onDomEvent(event) {
        switch (event) {
            case "DOMContentLoaded":
                this.TfWotd = this.find("tfWordOfTheDay");
                this.TfTimeHead = this.find("TFtime");

                const now = new Date();
                const hour = now.getHours();
                const minute = now.getMinutes();

                const key = `${hour}:${minute}`;

                this.TfWotd.innerHTML = await this.site.WordOfTheDay(key);
                this.TfTimeHead.innerHTML = `${now.toLocaleTimeString()}`;
                this.site.UpdateNews();
                this.bindNavBar();

                this.mainSection = this.find("mainTsectionFdiv");
                this.mainSectionWidth = this.mainSection ? (this.mainSection.clientWidth || this.mainSection.offsetWidth || 800) : 800;
                this.mainSectionHeight = this.mainSection ? (this.mainSection.clientHeight || this.mainSection.offsetHeight || 600) : 600;

                if (this.mainSection) {
                    this.iframe.frame.allow = "camera; microphone; geolocation";
                    this.iframe.frame.allowFullscreen = true;
                    this.iframe.frame.sandbox = "allow-scripts allow-same-origin allow-popups allow-downloads allow-modals";
                    this.iframe.frame.title = "Main Website Content";
                    this.iframe.frame.id = "TsunamiContent";
                    this.iframe.frame.name = "TsunamiMainFlowContent";
                    this.iframe.frame.style.width = `${Math.max(0, this.mainSectionWidth - 1)}px`;
                    this.iframe.frame.style.height = `${Math.max(0, this.mainSectionHeight - 1)}px`;
                    this.iframe.frame.style.background = "white";
                    this.iframe.frame.style.touchAction = "manipulation";
                    this.iframe.frame.style.pointerEvents = "auto";
                    //this.mainSection.appendChild(this.iframe.frame);
                    this.mainCanvas = document.createElement("canvas");
                    this.mainCanvas.name = "TsunamiMainFlowContent";
                    this.mainCanvas.id = "TsunamiContent";
                    this.mainCanvas.style.margin = "0 auto";
                    this.mainCanvas.style.background = "rgb(255, 255, 255)";
                    this.mainCanvas.style.display = "block";
                    this.mainCanvas.style.border = "1px solid black";
                    this.mainCanvas.style.cursor = "none";
                    this.mainCanvas.tabIndex = 1;
                    this.mainCanvas.imageSmoothingEnabled = true;
                    //this.mainCanvas.imageSmoothingQualty;
                    this.mainSection.appendChild(this.mainCanvas);
                    this.currentMainElement = this.mainCanvas;
                    window.addEventListener("blur", () => {
                        this.releaseAllInputs();
                    });

                    this.audioSkip = document.createElement("button");
                    this.audioTitle = this.find("TfRadioStuff") || document.createElement('div');
                    this.audioLast = document.createElement('button');
                    this.audioSystem = document.createElement('div');
                    this.audioRestart = document.createElement('button');
                    this.audioStart = document.createElement('button');
                    this.audioSkip = document.createElement('button');
                    this.RadioReady();
                    this.radiodock = document.getElementById("radioDock");
                    this.radiotoggle = document.getElementById("toggleRadio");
                    this.radioheader = document.getElementById("radioHeader");
                    this.RadioCanvas = document.getElementById("TFradioCanvas");

                    if (this.radioheader) {
                        this.radioheader.addEventListener("click", () => {
                            this.toggleRadioDock();
                        });
                    }
                    this.RadioOffscreenCanvas = this.RadioCanvas.transferControlToOffscreen();
                    this.mainOffscreenCanvas = this.mainCanvas.transferControlToOffscreen();
                    this.updateRadioState();
                    this.soundEngine.AudioElement.src = null;
                    await this.initTsunamiWorkers();
                }

                break;
            default:
                break;
        }
    }
}