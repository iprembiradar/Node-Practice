import { Router, Router } from "express";
import { Registerteacher } from "../Controlers/TeacherControlers";


const router = Router()

router.route ("/Register-teacher").post(Registerteacher)