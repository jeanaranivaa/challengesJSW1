function Image(title, artist, date) {
    this.title = title;
    this.artist = artist;
    this.date = date;
}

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

    show: function() {
        this.list.forEach(img => {
            console.log(`${img.title}
(${img.artist}, ${img.date})`);
        });
    },

    clear: function() {
        this.list = [];
        console.log("Lista vaciada.");
    }
};

images.add('Mona Lisa', 'Leonardo da Vinci', 1503);
images.add('The Starry Night', 'Vincent van Gogh', 1889);
images.add('Mona Lisa', 'Leonardo da Vinci', 1503); 

console.log("=== LISTA ===");
images.show();

images.clear();

console.log("=== DESPUÉS DE CLEAR ===");
images.show();