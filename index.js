const car = {
  brand: "Toyota",
  model: "Camry",
  color: "white",
  ShowBrand: function () {
    console.log("марка автомобиля:" + this.brand);
  },
  ShowModel: function () {
    console.log("модель автомобиля:" + this.model);
  },
  ShowColor: function () {
    console.log("цвет автомобиля:" + this.color);
  },
};

const book = {
  title: "Мастер и Маргарита",
  autor: "Булгаков",
  year: 1967,
  ShowTitle: function () {
    console.log("название книги:" + this.title);
  },
  ShowAutor: function () {
    console.log("автор книги:" + this.autor);
  },
  ShowYear: function () {
    console.log("год выпуска киниги:" + this.year);
  },
};

// пример использования объектов:

console.log("--книга--");
book.ShowTitle();
book.ShowAutor();
book.ShowYear();
