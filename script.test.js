const test = require('node:test');
const assert = require('node:assert/strict');
const { Book, EBook } = require('./script.js');

test('Book возвращает название и автора', () => {
    const book = new Book('Капитанская дочка', 'Пушкин');
    assert.equal(book.getInfo(), 'Капитанская дочка — Пушкин');
});

test('Book меняет название и сохраняет автора', () => {
    const book = new Book('Черновик', 'Гоголь');
    book.changeTitle('Ревизор');
    assert.equal(book.title, 'Ревизор');
    assert.equal(book.getInfo(), 'Ревизор — Гоголь');
});

test('EBook наследует свойства и методы Book', () => {
    const book = new EBook('Метель', 'Пушкин', 'pdf');
    assert.ok(book instanceof Book);
    assert.equal(book.getInfo(), 'Метель — Пушкин');
});

test('EBook добавляет формат к названию файла', () => {
    const book = new EBook('Метель', 'Пушкин', 'epub');
    assert.equal(book.format, 'epub');
    assert.equal(book.getFileName(), 'Метель.epub');
});

test('EBook использует новое название после переименования', () => {
    const book = new EBook('Черновик', 'Гоголь', 'pdf');
    book.changeTitle('Ревизор');
    assert.equal(book.getFileName(), 'Ревизор.pdf');
});
