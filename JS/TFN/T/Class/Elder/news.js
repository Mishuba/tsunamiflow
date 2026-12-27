import { HeaderWords } from "./Adult/words.js";
export class HeaderNews extends HeaderWords {
    NewsArray = new Array();
    constructor(options = {}) {
        super(options);
        this.NewsArray.push("Mishuba was born at 6 pounds 5 ounces...");
        this.NewsArray.push("Mishuba played basketball from 7th to 10th grade.");
        this.NewsArray.push("Mishuba received his BA in Sociology from the University of South Carolina in 2014.");
        this.NewsArray.push("Mishuba received a Presidential Physical Fitness Award signed by Bill Clinton.");
        this.NewsArray.push("Mishuba was a percussionist in school band.");
        this.NewsArray.push("Mishuba attended multiple schools across states.");
        this.NewsArray.push("Mishuba was a state 400m champion in 2008 and 2009.");
        this.NewsArray.push("Mishuba graduated from Blythewood High School.");
        this.NewsArray.push("Mishuba ran track at University of South Carolina.");
        this.NewsArray.push("Mishuba received TEFL certification in 2017.");
        this.NewsArray.push("Mishuba received MS in Entertainment Business from Full Sail University in 2020.");
    }
    UpdateNews(ReallyDude = Math.floor(Math.random() * this.NewsArray.length)) {
        let newsItems = this.find("NTS");
        newsItems.innerHTML = this.NewsArray[ReallyDude];
    }
}