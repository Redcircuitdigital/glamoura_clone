class GalleryModel {
	constructor(data = {}) {
		this.id = data.id;
		this.filename = data.filename;
		this.url = data.url;
	}

	static fromFilename(filename, url, id) {
		return new GalleryModel({ id, filename, url });
	}
}

module.exports = GalleryModel;
