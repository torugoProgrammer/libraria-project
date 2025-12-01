import { parse } from "csv-parse/sync";
import { Hono } from "hono";
import { CsvBook } from "../types/csvBook"
import { Book } from "../types/book";
import prisma from "../lib/prisma";

export const bookRouter = new Hono()

bookRouter.post('/upload', async c => {
    const BATCH_SIZE = 100
    try {
        const body = await c.req.parseBody()

        if (!body) return c.json({ message: 'Arquivo não encontrado.' }, 400)

        const fileContent = await (body.books as any).text()
        const records = parse<CsvBook>(fileContent, {
            columns: true,
            skip_empty_lines: true,
            bom: true,
            delimiter: ';',
            escape: '\\',
            relax_quotes: true
        })

        const books: Book[] = records.map(r => ({
            isbn: r.ISBN,
            title: r['Book-Title'],
            author: r["Book-Author"],
            publication_year: Number(r["Year-Of-Publication"]),
            publisher: r.Publisher,
            image: r["Image-URL-L"]
        }))
        
        let results

        for (let i = 0; i < books.length; i += BATCH_SIZE) {
            const batch = books.slice(i, i + BATCH_SIZE)
            results = prisma.$transaction(async (tx) => {
                const insertedBooks = []
                for (const row of books) {
                    const book = await tx.book.create({
                        data: row
                    })
                    insertedBooks.push(book)
                }
                return insertedBooks
            }, {timeout: 1000})
        }

        return c.json('livros enviados', 201)
    } catch (error: any) {
        return c.json(error.message, 500)
    }
})

bookRouter.get('/', async c => {
    try {
        const limit = Number(c.req.query('limit') || 100)
        const page = Number(c.req.query('page') || 1)
        const skip = (page - 1) * limit

        const books = await prisma.book.findMany({
            take: limit,
            skip,
            orderBy: {
                title: "asc"
            }
        })
        const total = await prisma.book.count()

        return c.json({
            data: books,
            meta: {
                total,
                page,
                totalPages: Math.ceil(total / limit)
            }
        })
    } catch (error: any) {
        return c.json(error.message, 500)
    }
})

bookRouter.get('/:id', async c => {
    try {
        const id = Number(c.req.param('id'))
        
        if (isNaN(id)) {
            return c.json({ message: 'ID inválido' }, 400)
        }

        const book = await prisma.book.findUnique({
            where: { uuid: id }
        })

        if (!book) {
            return c.json({ message: 'Livro não encontrado' }, 404)
        }

        return c.json(book)
    } catch (error: any) {
        return c.json(error.message, 500)
    }
})