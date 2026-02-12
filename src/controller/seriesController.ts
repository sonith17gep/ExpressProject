import { inject, injectable } from "inversify";
import { iseriesService } from "../services/seriesService";
import { Request, Response } from "express";
import { dto } from "../dto"
import { TYPES } from "../types";

@injectable()
export class seriesController {
    constructor( @inject(TYPES.seriesService) private service:iseriesService) {}
    genres = async(req:Request,res:Response) => {
        let _dto = new dto();
        try {
            const genres = await this.service.allGenres();
            _dto.success = true;
            _dto.data = genres;
            res.status(200).json(_dto)
        }
        catch(e:any) {
            _dto.message = e.message
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }

    findByGenre = async(req:Request,res:Response) => {
        let _dto = new dto();
        try {
            const serieses = await this.service.findByGenre(req.params.genre.toString());
            _dto.success = true;
            _dto.data = serieses;
            res.status(200).json(_dto)
        }
        catch(e:any) {
            _dto.message = e.message
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }

    deleteSeries = async(req:Request,res:Response) => {
        let _dto = new dto();
        try {
            const id = req.query.id?.toString();
            const result = await this.service.delete(id!)
            if(result) {
                _dto.message = 'Deleted..'; _dto.success = true;
            }
            else
            {
                 _dto.message = 'Not Deleted..'; _dto.success = false;
            }
            res.status(200).json(_dto)
        }
        catch(e:any) {
            _dto.message = e.message
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }

    addSeries = async(req:Request,res:Response) => {
        let _dto = new dto();
        try {
            const result = await this.service.add(req.body);
            if(result) {
                _dto.message = 'Added to DB..'; _dto.success = true;
            }
            else
            {
                 _dto.message = 'Not Added..'; _dto.success = false;
            }
            res.status(200).json(_dto)
        }
        catch(e:any) {
            _dto.message = e.message
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }

    updateSeries = async(req:Request,res:Response) => {
        let _dto = new dto();
        try {
            const result = await this.service.update(req.body)
            if(result) {
                _dto.message = 'Updated in DB..'; _dto.success = true;
            }
            else
            {
                 _dto.message = 'Not Updated..'; _dto.success = false;
            }
            res.status(200).json(_dto)
        }
        catch(e:any) {
            _dto.message = e.message
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }

}