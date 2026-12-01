//import { gameComponent } from "../../../../N/Games/Class/planetuniverse.js";
class GameWorld {
	stickman = null;
	player = new Array();
	opponent = new Array();
	worldai = null;
	worldaiEnabled = false;
	worldaiDecisionInterval = 6;
	worldaiDecisionFrame = 0;
	worldaiPreviousState = null;
	worldaiPreviousAction = null;
	frame = 0;
	offscreencanvas = null;
	canvastype = null;
	//Mechnics
	tfGravity = 0.01;
	tfGravitySpeed = 0;
	tfGravityBounce = 0.6;
	TfObstacles = [];

	//Ranking/PowerScaling
	GodRank = Infinity;
	RulerLevel = Math.pow(10, 10000);
	OmegaRank = Math.pow(10, 1000);
	XRank = Math.pow(10, 100);
	Godly = Math.pow(10, 97);
	MRank = Math.pow(10, 96);
	DemiGodRank = Math.pow(10, 93);
	YRank = Math.pow(10, 92)
	GodLike = Math.pow(10, 91);
	TsunamiFlowRank = Math.pow(10, 89);
	ZRank = Math.pow(10, 88);
	TranscendentLevel = Math.pow(10, 86);
	SSSRank = Math.pow(10, 85);
	GigaRank = Math.pow(10, 83);
	SSRank = Math.pow(10, 82);
	HyperRank = Math.pow(10, 80);
	SRank = Math.pow(10, 79);
	UltraRank = Math.pow(10, 77);
	ARank = Math.pow(10, 76);
	UniverseRank = Math.pow(10, 74);
	BRank = Math.pow(10, 73);
	RankBlackHoleLevel = Math.pow(10, 71);
	CRank = Math.pow(10, 70);
	RankStarLevel = Math.pow(10, 68);
	DRank = Math.pow(10, 67);
	RankSuperGalaxyLevel = Math.pow(10, 63);
	ERank = Math.pow(10, 64);
	RankGalaxyLevel = Math.pow(10, 62);
	FRank = Math.pow(10, 61);
	RankSolarSystemLevel = Math.pow(10, 59);
	GRank = Math.pow(10, 58);
	RankPlanetLevel = Math.pow(10, 56);
	HRank = Math.pow(10, 55);
	RankMoonLevel = Math.pow(10, 53);
	IRank = Math.pow(10, 52);
	RankOceanLevel = Math.pow(10, 49);
	JRank = Math.pow(10, 48);
	CommandarRank = Math.pow(10, 47);
	HuhCOmmander = Math.pow(10, 46);
	WoahWcommandar = Math.pow(10, 45);
	KRank = Math.pow(10, 44);
	Continent2Rank = Math.pow(10, 43);
	Continent1Rank = Math.pow(10, 42);
	RankContinentLevel = Math.pow(10, 41);
	LRank = Math.pow(10, 40);
	Country1Rank = Math.pow(10, 39);
	Country2Rank = Math.pow(10, 38);
	CountryLevel = Math.pow(10, 37);
	NRank = Math.pow(10, 36);
	CLrank = Math.pow(10, 35);
	ClRank = Math.pow(10, 34);
	CoastLevel = Math.pow(10, 33);
	ORank = Math.pow(10, 32);
	BossLevel = Math.pow(10, 31);
	BossSomething = Math.pow(10, 30);
	BossIdk = Math.pow(10, 29)
	PRank = Math.pow(10, 28);
	Nation2Rank = Math.pow(10, 27);
	Nation1Rank = Math.pow(10, 26);
	NationRank = Math.pow(10, 25);
	QRank = Math.pow(10, 24);
	RankDOlater = Math.pow(10, 23);
	RankLater = Math.pow(10, 22);
	RankMountain = Math.pow(10, 21);
	Rrank = Math.pow(10, 20);
	unknownCreateLater = Math.pow(10, 19);
	Createlater = Math.pow(10, 18);
	StateRank = Math.pow(10, 17);
	TRank = Math.pow(10, 16);
	MiniBoss = Math.pow(10, 15);
	CreateLaterRank = Math.pow(10, 14);
	ZipCodeRank = Math.pow(10, 13);
	URank = Math.pow(10, 12);
	EnemyRank = Math.pow(10, 11)
	CityRank = Math.pow(10, 10);
	AreaRank = Math.pow(10, 9)
	VRank = Math.pow(10, 8);
	FOrrestRank = Math.pow(10, 7);
	RankLakeLevel = Math.pow(10, 6);
	TownRank = Math.pow(10, 5)
	WRank = Math.pow(10, 4);
	StreetLevel = Math.pow(10, 3);
	HouseLevel = Math.pow(10, 2);
	BaseLevel = Math.pow(10, 1);
	//canvasctx = null;
	TfAudioVisualData = {
		dataArray: new Uint8Array(0),
		volume: 0,
		bass: 0,
		mid: 0,
		treble: 0,
		beat: false,
		timestamp: 0
	};
	constructor(options = {}) {
		if (options.offscreencanvas) {
			if (options.canvastype) {
				this.initRadioOffscreen(options.offscreencanvas, options.canvastype);
			} else {
				this.offscreencanvas = options.offscreencanvas;
			}
		}

		/*
		if (options.canvasctx) {
			this.canvasctx = options.canvasctx;
		}
		*/
	}
	initRadioOffscreen(canvas, canvastype) {
		if (this.offscreencanvas !== null) {
			return;
		} else {
			try {
				this.offscreencanvas = canvas;
				this.offscreencanvas.width = canvas.width;
				this.offscreencanvas.height = canvas.height;
				this.canvastype = canvastype;

				this.canvasctx = this.offscreencanvas.getContext(canvastype);
				if (!this.canvasctx) throw new Error(`${canvastype} context not supported`);
				this.isoffscreenReady = true;
				console.log(`Game OffscreenCanvas initialized with Game ${canvastype} context`);
			} catch (err) {
				console.error("OffscreenCanvas init failed:", err);
				this.canvasctx = null;
			}
		}
	}

	createComponent(width, height, color, x, y, speedX, speedY, type) {
		return { width, height, speedX, speedY, color, x, y, type };
	}

	backgroundComponent(data) {
		this.canvasctx.drawImage(data.battleBackground, 0, 0, this.offscreencanvas.width, this.offscreencanvas.height);
	}
	createObstacle() {
		let minHeight = this.offscreencanvas.width * 0.10;
		let maxHeight = this.offscreencanvas.width * 0.84;
		let heightTF = Math.floor(Math.random() * (maxHeight - minHeight + 1) + minHeight);
		let minGap = minHeight + 15;
		let maxGap = maxHeight - 15;
		let gap = Math.floor(Math.random() * (maxGap - minGap + 1) + minGap);

		this.TfObstacles.push(this.createComponent(10, heightTF - gap, "green", this.offscreencanvas.width, 0, 0, 0));
		this.TfObstacles.push(this.createComponent(10, this.offscreencanvas.width - heightTF - gap, "green", this.offscreencanvas.width, heightTF + gap, 0, 0));
	}
	obstacleComponent(data) {
		this.canvasctx.fillStyle = data.color;
		this.canvasctx.fillRect(data.x, data.y, data.width, data.height);
	}
	bottomMapTouch(sprite) {
		let rockbottom = this.offscreencanvas.height - 30;
		if (sprite.y > rockbottom) {
			sprite.y = rockbottom;
			this.tfGravitySpeed = -(this.tfGravitySpeed * this.tfGravityBounce)
		}
	}

	animationInterval(frameNumber, n) {
		return frameNumber % n === 0;
	}
	animationRame(ai) {
		const row = ai.spriteStates.findIndex(s => s.name === ai.spriteState);
		if (row < 0) {
			return;
		}
		const frameCount = ai.spriteStates[row].frames;
		ai.sy = row * ai.dh;
		ai.sx = (Math.floor(ai.sx / ai.dw) + 1) % frameCount * ai.dw;
	}
	newComponentPos(data) {
		data.x += data.speedX;
		data.y += data.speedY;
	}
	updateUserComponent(data) {
		/*
		if (this.offscreencanvas.width - data.width === this.offscreencanvas.width) {
			data.x = this.offscreencanvas.width - data.width - 1;
		} else if (data.width === 0) {
			data.x = data.width + 1;
		}

		if (this.offscreencanvas.height - data.height >= this.offscreencanvas.height) {
			data.y = this.offscreencanvas.height - data.height - 1;
		} else if (data.height <= 0) {
			data.y = data.height = 1;
		}
		*/
		data.spriteFrameInterval++;
		if (data.type === "sprite") {
			if (this.animationInterval(data.spriteFrameInterval, data.spriteSpeed)) {
				this.animationRame(data);
			}
			this.canvasctx.drawImage(data.sprite, data.sx, data.sy, data.dw, data.dh, data.x, this.offscreencanvas.height - data.y, data.width, data.height);
		} else if (data.type === "player") {
			this.obstacleComponent(data);
		} else {
			this.canvasctx.fillStyle = data.color;
			this.canvasctx.fillRect(data.x, this.offscreencanvas.height - data.y, data.width, data.height);
		}
	}
	crashWith(player, object) {
		let myLeft = player.x;
		let myRight = player.x + (player.width);
		let myTop = player.y;
		let myBottom = player.y + (player.height);
		let badLeft = object.x;
		let badRight = object.x + (object.width);
		let badTop = object.y;
		let badBottom = object.y + (object.height);
		let crash = true;
		switch (object.type) {
			case "environment":
				//Do not end game

				break;
			case "sprite":
				if ((myBottom < badTop) || (myTop > badBottom) || (myRight < badLeft) || (myLeft > badRight)) {
					crash = false;
				} else {
					crash = true;
					//Create logic that determines who hit who first and also based on power, durability and weakness.
					this.damageTotal(player, object, this.ActionMechanics(player));
				}
				//input damage function
				break;
			case "obstacle":
				if ((myBottom < badTop) || (myTop > badBottom) || (myRight < badLeft) || (myLeft > badRight)) {
					crash = false;
				}
				// prevent from moving in that direction or jump/climb/swim over it.
				break;
			case "background":
				//idk what ima do for it yet / maybe no crash maybe just prevent from going off screen
				if ((myBottom < badTop) || (myTop > badBottom) || (myRight < badLeft) || (myLeft > badRight)) {
					crash = false;
				}
				break;
			default:
				if ((myBottom < badTop) || (myTop > badBottom) || (myRight < badLeft) || (myLeft > badRight)) {
					crash = false;
					break;
				}
		}
		return crash;
	}
	MessageBoard(data) {
		let text = "Score: " + this.frame;
		this.canvasctx.font = `${data.textSize} ${data.textStyle}`;
		this.canvasctx.textAlign = data.textAlign;
		this.canvasctx.textBaseline = data.textBaseline;
		this.canvasctx.direction = data.textDirection;
		this.canvasctx.letterSpacing = data.letterSpacing;
		this.canvasctx.fontKerning = data.fontKerning;
		this.canvasctx.fontStretch = data.fontStretch;
		this.canvasctx.fontVariantCaps = data.fontVariantCaps;
		this.canvasctx.textRendering = data.textRendering;
		this.canvasctx.wordSpacing = data.wordSpacing;
		this.canvasctx.fillStyle = data.textColor;
		this.canvasctx.fillText(text, data.textWidth, data.textHeight /*, data.textSettings*/);
	}
	scheduleVisualizerFrame(callback) {
		// Try requestAnimationFrame first
		try {
			if (typeof requestAnimationFrame === "function") {
				this.visualizerUsingTimeout = false;
				return requestAnimationFrame(callback);
			}
		} catch (error) {
			if (error.name === "NotSupportedError") {
				//console.warn("❌ requestAnimationFrame not supported, falling back to setTimeout");
			} else {
				//console.error("Error in requestAnimationFrame:", error);
			}
		}

		// Fall back to setTimeout
		try {
			this.visualizerUsingTimeout = true;
			return setTimeout(callback, 16);
		} catch (error) {
			if (error.name === "NotSupportedError") {
				console.warn("❌ setTimeout not supported");
			} else {
				console.error("Error in setTimeout:", error);
			}
		}

		console.error("❌ No viable scheduling method available");
		return null;
	}
	everyInterval(n, frameNumber) {
		if ((frameNumber / n) % 1 == 0) {
			return true;
		} else {
			return false;
		}
	}
	clear() {
		this.canvasctx.clearRect(0, 0, this.offscreencanvas.width, this.offscreencanvas.height);
	}
	buttonKey(event) {
		switch (event.data.payload.key) {
			case "2": //left trigger

				break;
			case "3": //left bumper    

				break;
			case "8": //right bumper

				break;
			case "9": //right trigger

				break;
			case "w": // dpadUp
				this.stickman.y = this.stickman.y - 1;
				break;
			case "r": // select
				sprite.spriteState = "select";
				break;
			case "y": // start 

				break;
			case "i": // move 2

				break;
			case "a": // dpad left
				this.stickman.x = this.stickman.x - 1;
				break;
			case "d": // dpad right 
				this.stickman.x = this.stickman.x + 1;
				break;
			case "c": // controller pad left ()

				break;
			case "n": // controller pad right (h)

				break;
			case "j": // move 1

				break;
			case "l": // move 4

				break;
			case "x": // dpad down
				this.stickman.y = this.stickman.y + 1;
				break;
			case "m": // move 3

				break;
			default:

				break;
		}
	}

	gameActions(event) {
		this.tfGravitySpeed += this.tfGravity;
		this.tfGravityBounce = 0.6;
		switch (event.data.payload.action) {
			case "leftTrigger": //left trigger
				this.stickman.spriteState = "aoe skill";
				break;
			case "leftBumper": //left bumper    
				this.stickman.spriteState = "ultimate skill";
				break;
			case "rightBumper": //right bumper
				this.stickman.spriteState = "range skill";
				break;
			case "rightTrigger": //right trigger
				this.stickman.spriteState = "defense skill";
				//this.stickman.spriteState = "parry";
				break;
			case "up": // dpadUp
				switch (event.data.payload.system) {
					default:
						//this.stickman.spriteState = "crounch";
						//this.stickman.spriteState = "crawl";
						this.stickman.spriteState = "walk";
						//this.stickman.spriteState = "swim"; //in water.
						//this.stickman.spriteState = "climb"; //when climbing.
						this.tfGravity = -0.3;
						this.stickman.y += this.stickman.speedY;
						break;
				}
				break;
			case "select": // select
				this.stickman.spriteState = "select";
				break;
			case "start": // start 
				this.stickman.spriteState = "Start";
				break;
			case "move2": // move 2
				this.stickman.spriteState = "weak attack";
				break;
			case "left":
				switch (event.data.payload.system) {
					default:
						//this.stickman.spriteState = "crounch";
						//this.stickman.spriteState = "crawl";
						this.stickman.spriteState = "walk";
						//this.stickman.spriteState = "swim"; //in water.
						//this.stickman.spriteState = "climb"; //when climbing.
						this.stickman.x += this.stickman.speedX;
						break;
				}
				break;
			case "right": // dpad right 
				switch (event.data.payload.system) {
					default:
						//this.stickman.spriteState = "crounch";
						//this.stickman.spriteState = "crawl";
						this.stickman.spriteState = "walk";
						//this.stickman.spriteState = "swim"; //in water.
						//this.stickman.spriteState = "climb"; //when climbing.

						this.stickman.x += this.stickman.speedX;
						break;
				}
				break;
			case "padLeft": // controller pad left ()

				break;
			case "padRight": // controller pad right (h)

				break;
			case "move1": // move 1
				this.stickman.spriteState = "main attack";

				break;
			case "move4": // move 4
				this.stickamn.spriteState = "strong attack";
				break;
			case "down": // dpad down
				switch (event.data.payload.system) {
					default:
						//this.stickman.spriteState = "crounch";
						//this.stickman.spriteState = "crawl";
						this.stickman.spriteState = "walk";
						//this.stickman.spriteState = "swim"; //in water.
						//this.stickman.spriteState = "climb"; //when climbing.
						this.stickman.y += this.stickman.speedY;
						break;
				}
				break;
			case "move3": // move 3
				this.stickman.spriteState = "special attack";
				break;
			case "L stick click":
				this.stickman.spriteState = "evade skill";
				break;
			case "R stick click":
				//this.stickman.spriteState = "run"; //one hold
				this.stickman.spriteState = "jump"; //one click
				//this.stickman.spriteState = "fly"; // one click one hold
				//sprite.spriteState = "double jump"; two click
				//this.stickman.spriteState = "dive"; // one click in water. 
				break;
			default:
				this.stickman.spriteState = "stand";
				console.log("No action for this key: " + event.data.payload.key);
				break;
		}
	}
	buttonStatus(event) {
		switch (event.data.payload.buttonState) {
			case "pressed":
				this.gameActions(event);
				break;
			case "held":
				this.gameActions(event);
				break;
			case "released":
				this.stickman.spriteState = "stand";
				if (this.worldai !== null) {
					this.worldai.spriteState = "stand";
				} else {
					this.worldai = this.stickman;
					this.worldai.spriteState = "stand";
				}

				//this.gameActions(event);
				break;
			default:
				this.stickman.spriteState = "stand";
				if (this.worldai !== null) {
					this.worldai.spriteState = "stand";
				} else {
					this.worldai = this.stickman;
					this.worldai.spriteState = "stand";
				}
				this.gameActions(event);
				break;
		}
	}
	Visualizer(ai, user) {
		this.clear();
		ai.spriteFrameInterval++;

		//this.updateUserComponent(ai);
		this.updateUserComponent(user);
		// Draw text
		this.canvasctx.fillText(ai.spriteDialog.homepage[this.frame], ai.textWidth, ai.textHeight);

		// Bounce logic
		if (ai.textWidth + ai.speedX >= this.offscreencanvas.width || ai.textWidth + ai.speedX <= 0) {
			ai.speedX = -ai.speedX;
		}

		if (ai.textHeight + ai.speedY >= this.offscreencanvas.height || ai.textHeight + ai.speedY <= 0) {
			this.frame = (this.frame + 1) % ai.spriteDialog.homepage.length;
			ai.speedY = -ai.speedY;
		}

		// Move text
		ai.textWidth += ai.speedX;
		ai.textHeight += ai.speedY;
	}
	planetUniverse(ai, player = null) {
		if (this.crashWith(player, ai)) {
			this.stop();
			return;
		}

		this.clear();
	}

	RaceAgainstTheUniverse(user) {
		this.clear();
		this.frame = this.frame + 1;
		if (this.frame == 1 || this.everyInterval(75, this.frame)) {
			this.createObstacle();
		}
		this.backgroundComponent(user);
		this.MessageBoard(user);
		this.newComponentPos(user);
		this.updateUserComponent(user);
		for (let i = 0; i < this.TfObstacles.length; i += 1) {
			if (this.crashWith(user, this.TfObstacles[i])) {
				this.stopVisualizerLoop();
				return;
			} else {
				this.TfObstacles[i].speedX = -1;
				this.TfObstacles[i].speedY = 0;
				this.newComponentPos(this.TfObstacles[i]);
				this.updateUserComponent(this.TfObstacles[i]);
			}
		}
	}
	cancelVisualizerFrame(id) {
		if (id === null) {
			return;
		}

		if (this.visualizerUsingTimeout) {
			clearTimeout(id);
		} else {
			cancelAnimationFrame(id);
		}
	}
	startVisualizerLoop(event) {
		if (!this.offscreencanvas) {
			console.error("❌ No canvas available");
			return;
		}

		if (this.visualizerRunning) {
			return;
		}

		this.visualizerRunning = true;
		console.log("✅ Visualizer loop started");

		//Create
		/*
		entity.spriteStates.forEach((state, index) => {
			entity.spriteStatesFrames = {
				loc: [], frame: state.frames
			};
			for (let j = 0; j < state.frames; j++) {
				let positionX = j * entity.dw;
				let positionY = index * entity.dh;

				entity.spriteStatesFrames.loc.push({ x: positionX, y: positionY });
			}
			entity.spriteStates[state.name] = entity.spriteStatesFrames;
		});
		console.log(entity.spriteStates);
*/
		switch (event.data.payload.system) {
			case "homepage":
				if (this.stickman === null) {
					this.stickman = event.data.payload.user;
				}
				if (this.worldai === null) {
					if (event.data.payload.ai === "") {
						this.worldai = event.data.payload.user;
					} else {
						this.worldai = event.data.payload.ai;
					}
				}
				console.log(`✅ sprite dialog = ${this.stickman.spriteDialog.homepage}, textWidth = ${this.stickman.textWidth}, textHeight = ${this.stickman.textHeight}, speedX = ${this.stickman.speedX}, speedY = ${this.stickman.speedY}, color = ${this.stickman.color}, width = ${this.stickman.width}, height = ${this.stickman.height}, offscreencanvas.width = ${this.offscreencanvas.width}, offscreencanvas.height = ${this.offscreencanvas.height}, sprite = ${this.stickman.sprite}, sx = ${this.stickman.sx}, sy = ${this.stickman.sy}, dw = ${this.stickman.dw}, dh = ${this.stickman.dh}`);

				const vizloop = () => {
					if (!this.visualizerRunning) {
						return;
					}

					this.Visualizer(this.worldai, this.stickman);

					this.visualizerFrame = this.scheduleVisualizerFrame(vizloop);
				};

				vizloop();
				console.log("working homepage Visualizer loop started");
				self.postMessage(this.tycadome(
					"worker homepage game user",
					"game",
					"started.game",
					{
						source: "web worker",
						target: "device:web-001",
						worker: "none",
						internal: false
					},
					{
						status: "done",
						priority: "low",
					},
					"async",
					{
						system: "homepage",
						timestamp: performance.now()
					}
				))
				break;

			case "race against the universe":
				const RATU = () => {
					if (!this.visualizerRunning) {
						return;
					}

					if (this.stickman === null) {
						this.stickman = event.data.payload.user;
					}
					if (this.worldai === null) {
						if (event.data.payload.ai === "") {
							this.worldai = event.data.payload.user;
						} else {
							this.worldai = event.data.payload.ai;
						}
					}

					this.RaceAgainstTheUniverse(this.stickman);

					this.visualizerFrame = this.scheduleVisualizerFrame(RATU);
				};

				RATU();
				break;

			case "planet universe":
				const PlanetUniverse = () => {
					if (!this.visualizerRunning) {
						return;
					}

					if (this.stickman === null) {
						this.stickman = event.data.payload.user;
					}
					if (this.worldai === null) {
						if (event.data.payload.ai === "") {
							this.worldai = event.data.payload.user;
						} else {
							this.worldai = event.data.payload.ai;
						}
					}

					this.planetUniverse(entity);

					this.visualizerFrame = this.scheduleVisualizerFrame(PlanetUniverse);
				};

				PlanetUniverse();

				break;
			default:

				break;
		}
	}
	stopVisualizerLoop() {
		this.visualizerRunning = false;

		if (this.visualizerFrame !== null) {
			this.cancelVisualizerFrame(this.visualizerFrame);
			this.visualizerFrame = null;
		}
	}
	tycadome(id, type, action, meta, state, mode, payload, transfer = []) {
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

	StartVideoGame(event) {
		switch (event.data.payload.system) {
			case "homepage":
				this.startVisualizerLoop(event);
				break;
			case "race against the universe":
				this.startVisualizerLoop(event);
				break;
			case "planet universe":
				this.startVisualizerLoop(event);
			default:
				this.startVisualizerLoop(event);
				break;
		}
	}
	MessageReceived(event) {
		switch (event.data.type) {
			case "canvas":
				console.log(`the canvas sent to the audio worker has an data action to ${event.data.action}`);
				switch (event.data.action) {
					case "load.game.world.canvas":
						console.log(`this ${event.data.payload.canvas} should be an offscreencanvas`);
						console.log(`attempting to create a 2d canvas context in the game world worker `);
						this.initRadioOffscreen(event.data.payload.canvas, "2d");
						this.StartVideoGame(event);
						break;
					default:
						console.log(`the event data action was something i did not expect ${event.data.action}`);
						break;
				}
				break;
			case "game":
				switch (event.data.action) {
					case "start.game":
						if (this.visualizerRunning === true) {
							this.stopVisualizerLoop();
						}
						this.StartVideoGame(event);
						break;
					case "controller.input":
						switch (event.data.payload.system) {
							case "homepage":
								this.buttonStatus(event);
								break;
							case "race against the universe":
								this.buttonStatus(event);
								break;
							case "planet universe":
								this.buttonStatus(event);
								break;
							default:
								this.buttonStatus(event);
								break;
						}
						break;
					default:
						if (this.visualizerRunning === true) {
							this.stopVisualizerLoop();
						}
						this.StartVideoGame(event);
						break;
				}
				break;
			case "audio.worklet": {
				const payload = event.data.payload || {};
				if (event.data.action === "audio.visual.data") {
					if (payload.dataArray) {
						this.TfAudioVisualData.dataArray =
							payload.dataArray instanceof Uint8Array
								? payload.dataArray
								: new Uint8Array(payload.dataArray);
					}

					this.TfAudioVisualData.volume = Number(payload.volume) || 1;
					this.TfAudioVisualData.bass = Number(payload.bass) || 0;
					this.TfAudioVisualData.mid = Number(payload.mid) || 0;
					this.TfAudioVisualData.treble = Number(payload.treble) || 0;
					this.TfAudioVisualData.beat = Boolean(payload.beat);
					this.TfAudioVisualData.timestamp = Date.now();

					if (!this.visualizerRunning) {
						//this.startVisualizerLoop(this.worldai);
					}
				}
			}
				break;
			default:
				console.error(`Unhandled event type: ${event.data.type}`);
				break;
		}
	}
}

const world = new GameWorld();

self.onmessage = async (e) => {
	world.MessageReceived(e);
}

self.onerror = async (e) => {
	try {
		const err = e?.error || e;
		self.postMessage(tycadome(
			"tycadome-guest" /*+ Date.now()*/,
			"error",
			"world.worker.error",
			{
				source: "web",
				target: "device:web-001",
				layer: "tf",
				worker: "world"
			},
			{
				status: "pending",
				priority: "low"
			},
			"async",
			{
				system: "World Worker",
				message: err?.message || String(err),
				filename: err?.fileName || null,
				lineno: err?.lineNumber || null,
				colno: err?.columnNumber || null,
				stack: err?.stack || null,
				rawEvent: e
			}));

	} catch (postErr) {
		console.error("Worker onerror failed to post:", postErr);
		console.trace();
	}
	console.error("Worker error:", e);
	console.trace();
};
