import  { Router } from "express";

const subscriptionRouter = Router();

subscriptionRouter.get('/', (req, res) => {
    res.send('GET all subscriptions'   );
});

subscriptionRouter.get('/:id', (req, res) => {
    res.send('GET subscription details');
});

subscriptionRouter.post('/', (req, res) => {
    res.send('Create a new subscription');
}); 

subscriptionRouter.put('/:id', (req, res) => {
    res.send('Update subscription details');
});

subscriptionRouter.delete('/:id', (req, res) => {
    res.send('Delete a subscription');
}); 

subscriptionRouter.get('/user/:id', (req, res) => {
    res.send('Get all user subscriptions');
});

subscriptionRouter.put('/cancel/:id', (req, res) => {
    res.send('Cancel a subscription');
});

subscriptionRouter.get('/upcoming-renewals', (req, res) => {
    res.send('Get upcoming subscription renewals');
});

export default subscriptionRouter;
