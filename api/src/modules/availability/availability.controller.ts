import type { Request, Response } from "express"

const getAllAvailabilities = async (req: Request, res: Response) => {
    res.send({data: [123, 456, 789]})
}

export default{
    getAllAvailabilities
}