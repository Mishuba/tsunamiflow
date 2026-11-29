import { AiWizard } from "./Adult/ai6.js";


export class AiMaster extends AiWizard {
    sprite = null;
    constructor(options = {}) {
        super(options);
        if (options.sprite) {
            this.sprite = options.sprite;
        }
    }
}