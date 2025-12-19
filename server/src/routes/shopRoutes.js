import express from 'express';
import { verifyToken } from '../middleware/verifyToken.js';
import { getShopItems,getOwnedItems,buyItem} from '../controllers/shopConteoller.js';



const router = express.Router();
// get the shop
 router.get('/', verifyToken, getShopItems);
// buy accessory
 router.post('/', verifyToken, buyItem);
  export default router;