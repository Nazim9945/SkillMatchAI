import {Request} from 'express'
import TryCatch from "../middleware/TryCatch";

export const profile = TryCatch(async (req: Request, res) => {
    // @ts-ignore
  const user = req.user;

  res.json(user);
});
