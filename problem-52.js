/* Author: ALEXANDRA KEDJU
   Solution: Library Book Manager
*/

// Initial catalog
let book = ["The Hobbit", "1984", "To Kill a Mockingbird", "The Great Gatsby", "Moby Dicky"];

// 1. Print total number of books
console.log(`Total books: ${books.length}`);

// 2. Add a new book to the catalog
books.push("Brave New World");
books.push("The catcher in the Rye");


console.log(`\ncatalog after adding new books: ${books}`);


// 3. Remove The First book
const Removedbook = book.shift()
console.log (`\nRemoved first book: ${RemovedBook}`);

// 4. Check if "1984" exist in the catalog
let bookfound = false;

for (let i = 0, i < books.length; i++) {
    if(books[i] === "1984") {
        bookFound = true;
        break;
    }
}(

if(bookFound) {
    console.log (`\nBook in the catalog`);
} else{
    console.log("\nBook not found"),
}

// 5. Print all the books with position numbers
console.log(`\nBooks in the labrary:`);

for (let i = 0; i < books.length; i++) {
    console.log(`$(i + 1) - ${books[i]}`);
}

// 6. count books counting "the"
let booksWithThe = 0;

for (let i = 0; i < book.length; i++) {
    const bookTitle = books[i];

    if(bookTitle.includes("The")) {
        booksWithThe++;
    }
}

// 7. Print result
console.log(`\nBooks containing 'the': ${booksWithThe}`);

