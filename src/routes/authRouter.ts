import express from 'express'
import AuthControllers from '../controllers/auth.controller'
import OutletControllers from '../controllers/_auth/_outlet.controller'
import PaketControllers from '../controllers/_auth/_packet.controller'
import UsersControllers from '../controllers/_auth/_users.controller'
import PesananControllers from '../controllers/_auth/_pesanan.controller'
import { AuthorizationRole, AuthenticationToken } from '../middlewares/auth.middleware'

const router = express.Router()
const authController = new AuthControllers()
const outletController = new OutletControllers()
const paketController = new PaketControllers()
const usersController = new UsersControllers()
const pesananController = new PesananControllers()

//auth user
router.post("/auth/register", authController.Register);
router.post("/auth/login", authController.Login)
//pesanan
router.post("/auth/order", pesananController._Create)


//Authorization

//pesanan
router.get("/orders", pesananController._getByStatus)

//outlet
router.post("/outlets", outletController._Create)
router.get("/outlets",  outletController._GetAll)
router.put("/outlets/:id",  outletController._Update)
router.delete("/outlets/:id",  outletController._Delete)

//paket
router.post("/paket", paketController._Create)
router.get("/paket",  paketController._GetAll)
router.put("/paket/:id",  paketController._Update)
router.delete("/paket/:id",  paketController._Delete)

//users
router.post("/users", usersController._Create)
router.get("/users",  usersController._GetAll)
router.put("/users/:id",  usersController._Update)
router.delete("/users/:id",  usersController._Delete)

export default router;