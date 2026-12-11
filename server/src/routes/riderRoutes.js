import express from 'express'

import {
    getRiderLocation,
    updateRiderLocation
} from '../controllers/riderController.js'

const router = express.Router()

router.post('/:id/location',updateRiderLocation)
router.get('/:id/location',getRiderLocation)

export default router