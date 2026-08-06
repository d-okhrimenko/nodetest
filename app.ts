import express, { type Express, type Request, type Response } from 'express';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
    const name = req.query['name'];
    const message = name ? "Hello " + name : 'Hello World!';
    res.send(message);
});

console.log('listen on port 3000');
app.listen(3000);
