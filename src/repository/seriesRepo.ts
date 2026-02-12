import { MongoClient, ObjectId, Collection, Db, Filter, DeleteResult, Decimal128, UpdateResult }from "mongodb";
import { config } from "../config";
import { injectable } from "inversify";

export class netflixSeries {
    _id?: ObjectId | string;
    title: string='';
    genre: string='';
    seasons: number= 0;
    rating: number= 0.0;
    language: string='';
}

export interface iseriesRepo {
    genres():Promise<string[]>; 
    getSeriesByGenre(genre:string):Promise<netflixSeries[]>;
    deleteSeries(id:string):Promise<number>;
    addSeries(item:netflixSeries):Promise<boolean>;
    updateSeries(item:netflixSeries):Promise<boolean>;
}

@injectable()
export class seriesRepo implements iseriesRepo {
    client!:MongoClient;
    db!:Db;
    series!:Collection<netflixSeries>;

    constructor() {
        this.client = new MongoClient(config.MongoCstring);
        this.client.connect().then (c=>{
            this.db = this.client.db(config.MongoDB);
            this.series = this.db.collection(config.MongoCollection);
        })
    }
    
    async genres(): Promise<string[]> {
        const result = await this.series.distinct('genre');
        return result
    }
    async getSeriesByGenre(genre: string): Promise<netflixSeries[]> {
        const filter:Filter<netflixSeries> = {genre:genre};
        const result = await this.series.find<netflixSeries>(filter).project<netflixSeries>({}).toArray();
        return result;
    }
    async deleteSeries(id: string): Promise<number> {
        const filter:Filter<netflixSeries> = {_id: new ObjectId(id)};
        const result:DeleteResult = await this.series.deleteOne(filter);
        return result.deletedCount;
    }
    async addSeries(item: netflixSeries): Promise<boolean> {
        delete item._id;
        const result = await this.series.insertOne(item);
        return result.acknowledged;
    }
    async updateSeries(item: netflixSeries): Promise<boolean> {
        const filter:Filter<netflixSeries> = {_id: new ObjectId(item._id)};
        const update = {$set:{title:item.title,genre:item.genre,seasons:item.seasons,rating:item.rating,language:item.language}};
        const result:UpdateResult = await this.series.updateOne(filter,update);
        return result.modifiedCount >= 1 ? true:false;
    }
}
