import { iseriesRepo, netflixSeries } from "../repository/seriesRepo";
import { inject, injectable } from "inversify";
import { TYPES } from "../types";

export interface iseriesService {
    allGenres():Promise<string[]>;
    findByGenre(genre:string):Promise<netflixSeries[]>;
    add(item:netflixSeries):Promise<boolean>
    update(item:netflixSeries):Promise<boolean>;
    delete(id:string):Promise<boolean>;
}

@injectable()
export class seriesService implements iseriesService {

    constructor( @inject(TYPES.seriesRepo) private repo:iseriesRepo) {}

    async allGenres(): Promise<string[]> {
        const genres = await this.repo.genres();
        return genres;
    }
    async findByGenre(genre: string): Promise<netflixSeries[]> {
        const serieses:netflixSeries[] = await this.repo.getSeriesByGenre(genre);
        return serieses;
    }
    async add(item: netflixSeries): Promise<boolean> {
        const result = await this.repo.addSeries(item);
        return result;
    }
    async update(item: netflixSeries): Promise<boolean> {
        const result = await this.repo.updateSeries(item);
        return result;
    }
    async delete(id: string): Promise<boolean> {
        const result = await this.repo.deleteSeries(id);
        return result == 1 ? true : false;
    }
}