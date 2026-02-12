import express, { Request, Response } from "express";
import { config } from "./config";
import { TYPES } from "./types";
import cors from 'cors';
import { container } from "./container";
import { seriesController } from "./controller/seriesController";
const app= express();
app.use(express.json());

const ANGULARAPP_URL=config.AngularAppURL

const corsOptions = {
  origin: ANGULARAPP_URL, // Update this to your Angular URL
  methods: 'GET,POST,PUT,DELETE,OPTIONS',
  allowedHeaders: 'Content-Type,Authorization'
};

const controller = container.get<seriesController>(TYPES.seriesController);

app.use(cors(corsOptions));

app.get('/', (req:Request,res:Response) => {
  res.status(200).json({message:' Welcome to Netflix\'s Series Database REST Service '});
});

app.get('/genres',controller.genres); //get all genres

app.get('/series/:genre',controller.findByGenre); // getseries by genres

app.delete('/delete',controller.deleteSeries) // delete series from db

app.post('/add',controller.addSeries) // add series to db

app.put('/update',controller.updateSeries) // update series indb


app.listen(config.Port,()=> console.log(`Express Server listening on port ${config.Port}`));
