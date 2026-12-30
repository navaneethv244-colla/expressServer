const express=require('express')
const petcontroller=require('../controllers/petcontroller')

const petRoute = express.Router()

petRoute.get('/allpets',petcontroller.getAllpets)

petRoute.get('/pet/:id',petcontroller.getApet)

petRoute.delete('/delete/:id',petcontroller.deleteApet)

petRoute.post('/pet',petcontroller.addApet)

petRoute.put('/pet/:id',petcontroller.updatePet)

module.exports = petRoute

