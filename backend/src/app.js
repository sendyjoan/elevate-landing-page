import 'dotenv/config'
import express from 'express'
import cors from 'cors'

// Infrastructure — Persistence
import { InMemoryBootcampRepository }  from './infrastructure/persistence/InMemoryBootcampRepository.js'
import { InMemoryContactRepository }   from './infrastructure/persistence/InMemoryContactRepository.js'
import { InMemoryEnrollmentRepository } from './infrastructure/persistence/InMemoryEnrollmentRepository.js'
import { InMemorySubscriberRepository } from './infrastructure/persistence/InMemorySubscriberRepository.js'
import { KnexAdminUserRepository }     from './infrastructure/persistence/KnexAdminUserRepository.js'
import db from './db.js'

// Application — Use Cases
import { GetActiveBootcamps } from './application/use-cases/bootcamp/GetActiveBootcamps.js'
import { ListBootcamps }      from './application/use-cases/bootcamp/ListBootcamps.js'
import { CreateBootcamp }     from './application/use-cases/bootcamp/CreateBootcamp.js'
import { UpdateBootcamp }     from './application/use-cases/bootcamp/UpdateBootcamp.js'
import { DeleteBootcamp }     from './application/use-cases/bootcamp/DeleteBootcamp.js'

import { SubmitContact }   from './application/use-cases/contact/SubmitContact.js'
import { ListContacts }    from './application/use-cases/contact/ListContacts.js'
import { MarkContactRead } from './application/use-cases/contact/MarkContactRead.js'
import { DeleteContact }   from './application/use-cases/contact/DeleteContact.js'

import { RegisterEnrollment } from './application/use-cases/enrollment/RegisterEnrollment.js'
import { ListEnrollments }    from './application/use-cases/enrollment/ListEnrollments.js'

import { AddSubscriber }    from './application/use-cases/subscriber/AddSubscriber.js'
import { ListSubscribers }  from './application/use-cases/subscriber/ListSubscribers.js'
import { ToggleSubscriber } from './application/use-cases/subscriber/ToggleSubscriber.js'
import { DeleteSubscriber } from './application/use-cases/subscriber/DeleteSubscriber.js'

import { LoginAdmin }        from './application/use-cases/admin/LoginAdmin.js'
import { GetDashboardStats } from './application/use-cases/admin/GetDashboardStats.js'

// Infrastructure — HTTP
import { BootcampController }    from './infrastructure/http/controllers/BootcampController.js'
import { ContactController }     from './infrastructure/http/controllers/ContactController.js'
import { EnrollmentController }  from './infrastructure/http/controllers/EnrollmentController.js'
import { SubscriberController }  from './infrastructure/http/controllers/SubscriberController.js'
import { AuthController }        from './infrastructure/http/controllers/AuthController.js'

import { publicRoutes } from './infrastructure/http/routes/public.routes.js'
import { adminRoutes }  from './infrastructure/http/routes/admin.routes.js'

const APP_ENV  = process.env.APP_ENV || 'development'
const JWT_SECRET = process.env.JWT_SECRET || 'evaluate-secret-key-change-in-production'

export function createApp() {
  // ── Repositories (singletons) ──────────────────────────────────────────────
  const bootcampRepo   = new InMemoryBootcampRepository()
  const contactRepo    = new InMemoryContactRepository()
  const enrollmentRepo = new InMemoryEnrollmentRepository()
  const subscriberRepo = new InMemorySubscriberRepository()
  const adminUserRepo  = new KnexAdminUserRepository(db)

  // ── Use Cases ──────────────────────────────────────────────────────────────
  const getActiveBootcamps = new GetActiveBootcamps(bootcampRepo)
  const listBootcamps      = new ListBootcamps(bootcampRepo)
  const createBootcamp     = new CreateBootcamp(bootcampRepo)
  const updateBootcamp     = new UpdateBootcamp(bootcampRepo)
  const deleteBootcamp     = new DeleteBootcamp(bootcampRepo)

  const submitContact   = new SubmitContact(contactRepo)
  const listContacts    = new ListContacts(contactRepo)
  const markContactRead = new MarkContactRead(contactRepo)
  const deleteContact   = new DeleteContact(contactRepo)

  const registerEnrollment = new RegisterEnrollment(enrollmentRepo, bootcampRepo)
  const listEnrollments    = new ListEnrollments(enrollmentRepo)

  const addSubscriber    = new AddSubscriber(subscriberRepo)
  const listSubscribers  = new ListSubscribers(subscriberRepo)
  const toggleSubscriber = new ToggleSubscriber(subscriberRepo)
  const deleteSubscriber = new DeleteSubscriber(subscriberRepo)

  const loginAdmin       = new LoginAdmin(adminUserRepo, JWT_SECRET)
  const getDashboardStats = new GetDashboardStats(bootcampRepo, contactRepo, subscriberRepo)

  // ── Controllers ────────────────────────────────────────────────────────────
  const bootcampController   = new BootcampController({ getActiveBootcamps, listBootcamps, createBootcamp, updateBootcamp, deleteBootcamp })
  const contactController    = new ContactController({ submitContact, listContacts, markContactRead, deleteContact })
  const enrollmentController = new EnrollmentController({ registerEnrollment, listEnrollments })
  const subscriberController = new SubscriberController({ addSubscriber, listSubscribers, toggleSubscriber, deleteSubscriber })
  const authController       = new AuthController({ loginAdmin, adminUserRepository: adminUserRepo, getDashboardStats })

  // ── Express App ────────────────────────────────────────────────────────────
  const app = express()
  app.use(express.json())
  app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }))

  if (APP_ENV !== 'production') {
    app.use((req, _res, next) => {
      console.debug(`[DEBUG] ${req.method} ${req.path}`)
      next()
    })
  }

  app.use('/api', publicRoutes({ bootcampController, contactController, enrollmentController, subscriberController }))
  app.use('/api/admin', adminRoutes({ authController, bootcampController, contactController, enrollmentController, subscriberController, jwtSecret: JWT_SECRET }))

  return app
}
