import express from 'express';
import { verifyToken } from '../middleware/verifyToken.js';
import { sendFriendRequest,getFriendsList,getFriendRequests,respondToFriendRequest ,removeFriend,searchUsers} from '../controllers/playerController.js';

const router = express.Router();
//  get friends list
router.get('/', verifyToken, getFriendsList);

// send friend request
 router.post('/friendRequests', verifyToken, sendFriendRequest);
 // get all friend requests
 router.get('/friendRequests', verifyToken, getFriendRequests); // may be deleted
 // respond to freind request
 router.post('/friendRequestRespond', verifyToken, respondToFriendRequest);
 // remove friend
 router.delete(['/removeFreind','/removeFreind/:friendId'], verifyToken, removeFriend);

 router.get('/search', verifyToken, searchUsers);

  export default router;