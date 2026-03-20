function Image(title, artist, date) {
    this.title = title;
    this.artist = artist;
    this.date = date;
}

Image.prototype.show = function() {
    console.log(`${this.title}
(${this.artist}, ${this.date})`);
};


let images = {
    list: [],

    
    contains: function(title) {
        return this.list.some(img => img.title === title);
    },

    
    add: function(title, artist, date) {
        if (!this.contains(title)) {
            let newImage = new Image(title, artist, date);
            this.list.push(newImage);
        } else {
            console.log(`La imagen "${title}" ya existe.`);
        }
    },

    
    edit: function(title, artist, date) {
        let img = this.list.find(img => img.title === title);

        if (img) {
            img.artist = artist;
            img.date = date;
        } else {
            console.log(`No se encontró la imagen "${title}"`);
        }
    },

    
    delete: function(title) {
        let index = this.list.findIndex(img => img.title === title);

        if (index !== -1) {
            this.list.splice(index, 1);
        } else {
            console.log(`No se encontró la imagen "${title}"`);
        }
    },

    
    show: function() {
        this.list.forEach(img => img.show());
    },

    
    clear: function() {
        this.list = [];
        console.log("Lista vaciada.");
    }
};

images.add('Mona Lisa', 'Leonardo da Vinci', 1503);
images.add('The Starry Night', 'Vincent van Gogh', 1889);
images.add('The Scream', 'Edvard Munch', 1893);

console.log("=== LISTA ORIGINAL ===");
images.show();


images.edit('Mona Lisa', 'Da Vinci', 1504);

console.log("=== DESPUÉS DE EDIT ===");
images.show();


images.delete('The Starry Night');

console.log("=== DESPUÉS DE DELETE ===");
images.show();


images.clear();

console.log("=== DESPUÉS DE CLEAR ===");
images.show();