import React, { Component } from 'react'
import { v4 } from 'uuid'
import Popup from '../ui/Popup'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons'

export default class Table extends Component {
    constructor() {
        super()
        this.state = {
            title: "",
            author: "",
            genre: "",
            price: "",
            books: [],
            updatingBook: null,
            showForm: false,
            search: ""
        }
    }

    handleSubmit = (e) => {
        e.preventDefault()
        const { title, author, genre, price, books, updatingBook } = this.state

        if (updatingBook) {
            this.setState({
                books: books.map((book) => book.id == updatingBook.id ? { ...book, title, author, genre, price } : book), title: '', author: '', genre: '', price: '', updatingBook: null
            })
        } else {
            const newBook = {
                id: v4(),
                title,
                author,
                genre,
                price
            }

            this.setState({ books: [...books, newBook], title: '', author: '', genre: '', price: '' })
        }

        this.setState({ showForm: false })
    }

    handleDelete = (id) => {
        const { books } = this.state

        this.setState({
            books: books.filter((book) => book.id != id)
        })
    }

    handleUpdate = (book) => {
        this.setState({ title: book.title, author: book.author, genre: book.genre, price: book.price, updatingBook: book, showForm: true })
    }

    render() {
        const { title, author, genre, price, books, updatingBook, showForm, search } = this.state

        return (
            <>
                <div className="max-w-5xl mx-auto mt-10">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Search"
                            value={search}
                            onChange={(e) => this.setState({ search: e.target.value })}
                            className="w-full border-2 border-gray-300 rounded-lg px-4 py-2"
                        />
                        <button
                            onClick={() => this.setState({ showForm: true })}
                            className='text-white bg-black px-5 rounded-lg'
                        >+Add</button>
                    </div>

                    <h2 className="text-2xl font-semibold m-4 text-center">Library</h2>

                    <div className="">
                        <table className="w-full bg-gray-100 rounded-xl overflow-hidden">
                            <thead className="bg-black text-white">
                                <tr>
                                    <th className="py-3 px-6 text-left">#</th>
                                    <th className="py-3 px-6 text-left">Title</th>
                                    <th className="py-3 px-6 text-left">Author</th>
                                    <th className="py-3 px-6 text-left">Genre</th>
                                    <th className="py-3 px-6 text-left">Price</th>
                                    <th>Update</th>
                                    <th>Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    books
                                        .filter(book =>
                                            search.length === 0 ||
                                            book.title.toLowerCase().includes(search.toLowerCase()) ||
                                            book.author.toLowerCase().includes(search.toLowerCase()) ||
                                            book.genre.toLowerCase().includes(search.toLowerCase())
                                        )
                                        .map((book, index) => (
                                            <tr key={book.id} className="border-b hover:bg-gray-200">
                                                <td className="py-3 px-6">{index + 1}</td>
                                                <td className="py-3 px-6">{book.title}</td>
                                                <td className="py-3 px-6">{book.author}</td>
                                                <td className="py-3 px-6">{book.genre}</td>
                                                <td className="py-3 px-6">{book.price}</td>
                                                <td onClick={() => this.handleUpdate(book)} className="text-center"><FontAwesomeIcon icon={faPen} style={{ color: "#000000", }} /></td>
                                                <td onClick={() => this.handleDelete(book.id)} className="text-center"><FontAwesomeIcon icon={faTrash} style={{ color: "#000000", }} /></td>
                                            </tr>
                                        ))
                                }
                            </tbody>
                        </table>
                    </div>
                </div>

                <Popup isShow={showForm} onClose={() => this.setState({ showForm: false })}>
                    <div className="bg-white rounded-2xl p-6">
                        <h2 className="text-2xl font-semibold mb-6 text-center">{updatingBook ? "Update book" : "Add book"}</h2>
                        <form onSubmit={this.handleSubmit}>
                            <label className="text-sm font-medium mb-1">Title</label>
                            <input
                                value={title}
                                onChange={(e) => this.setState({ title: e.target.value })}
                                type="text"
                                name="title"
                                placeholder="Enter book title"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4"
                                required
                            />

                            <label className="block text-sm font-medium mb-1">Author</label>
                            <input
                                value={author}
                                onChange={(e) => this.setState({ author: e.target.value })}
                                type="text"
                                name="author"
                                placeholder="Enter author name"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4"
                                required
                            />

                            <label className="block text-sm font-medium mb-1">Genre</label>
                            <input
                                value={genre}
                                onChange={(e) => this.setState({ genre: e.target.value })}
                                type="text"
                                name="genre"
                                placeholder="Enter genre"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4"
                                required
                            />

                            <label className="block text-sm font-medium mb-1">Price</label>
                            <input
                                value={price}
                                onChange={(e) => this.setState({ price: e.target.value })}
                                type="number"
                                name="price"
                                placeholder="Enter price"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4"
                                required
                            />

                            <button
                                type="submit"
                                className="w-full bg-black text-white font-semibold py-2 rounded-lg"
                            >
                                {updatingBook ? "Update book" : "Add book"}
                            </button>
                        </form>
                    </div>
                </Popup>
            </>
        )
    }
}
