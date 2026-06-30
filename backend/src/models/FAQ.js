class FAQModel {
	constructor(data = {}) {
		this.id = Number(data.id);
		this.question = data.question;
		this.answer = data.answer;
	}

	static from(data) {
		return new FAQModel(data);
	}
}

module.exports = FAQModel;
