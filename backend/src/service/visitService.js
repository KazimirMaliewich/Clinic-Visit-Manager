const { AppDataSource } = require("../data-source.js")
const Visit = require("../repository/Visit.js")
const Doctor = require("../repository/Doctor.js")
const visitRepository = AppDataSource.getRepository(Visit);
const doctorRepository = AppDataSource.getRepository(Doctor);
const { ILike } = require("typeorm")
async function createVisit(request, response) {
  try {
    const user = request.user;
    const { doctor, ...rest } = request.body
    const doctorDB = await doctorRepository.findOneBy({
      speciality: doctor
    })
    const visit = visitRepository.create({
      ...rest,
      user: { id: user.id }, // 🔗 ВАЖНО — привязка к юзеру
      doctor: { id: doctorDB.id }
    });
    await visitRepository.save(visit);
    const visitWithRelations = await visitRepository.findOne({
      where: { id: visit.id },
      relations: ["user", "doctor"],
    });
    return response.status(201).json(visitWithRelations);
  } catch (error) {
    return response.status(500).json({
      message: error.message,
    });
  }
}
async function getVisitById(request, response) {
  try {
    const user = request.user
    const { id } = request.params
    const visit = await visitRepository.findOne({
      where: { id },
      relations: ['user', 'doctor']
    })
    if (!visit) {
      const err = new Error("Bad request")
      err.status = 404;
      throw err
    }
    return response.json(visit)
  }
  catch (error) {
    return response.status(error.status || 500).json({
      message: error.message || "Server error"
    })
  }
}

async function searchVisit(request, response) {
  try {
    const { cardsSearch, priority, status } = request.query
    const today = new Date()

    const query = visitRepository
      .createQueryBuilder('visit')
      .leftJoinAndSelect('visit.doctor', 'doctor')

    if (cardsSearch && cardsSearch.trim() !== '') {
      query.andWhere(
        `(visit.fullName ILIKE :search
    OR visit.description ILIKE :search
    OR CAST(visit.heartPressure AS TEXT) ILIKE :search
    OR visit.visitGoal ILIKE :search
    OR CAST(visit.weight AS TEXT) ILIKE :search
    OR CAST(visit.age AS TEXT) ILIKE :search
    OR visit.heartIllnesses ILIKE :search
    OR doctor.name ILIKE :search
    OR doctor.speciality ILIKE :search)`,
        { search: `%${cardsSearch}%` }
      )
    }

    if (priority) {
      query.andWhere('visit.priority = :priority', { priority })
    }

    if (status === 'finished') {
      query.andWhere('visit.visitDate < :today', { today })
    }

    if (status === 'in progress') {
      query.andWhere('visit.visitDate >= :today', { today })
    }

    const card = await query.getMany()

    return response.json(card)
  } catch (error) {
    return response.status(error.status || 500).json({
      message: error.message || "Server error"
    })
  }
}

async function deleteVisit(request, response) {
  try {
    const card = await visitRepository.findOne({
      where: { id: +request.params.id },
    })
    if (!card) {
      const err = new Error("Not found")
      err.status = 404;
      throw err
    }
    await visitRepository.delete({ id: card.id })
    response.json({ message: "succesfull delete" })
  } catch (error) {
    return response.status(error.status || 500).json({
      message: error.message || "Sever error"
    })
  }
}

async function updateVisit(request, response) {

  try {
    const result = await AppDataSource.transaction(async (manager) => {
      const doctor = await manager.findOne(Doctor, {
        where: { speciality: request.body.doctor }
      });


      if (!doctor) {
        const err = new Error("Doctor was not found")
        err.status = 404;
        throw err
      }
      const card = await manager.findOne(Visit, {
        where: { id: +request.params.id }
      });
      if (!card) {
        const err = new Error("Not found")
        err.status = 404;
        throw err
      }
      card.visitGoal = request.body.visitGoal;
      card.visitDate = request.body.visitDate;
      card.description = request.body.description;
      card.fullName = request.body.fullName;
      card.priority = request.body.priority;

      switch (doctor.speciality) {
        case "cardiologist":
          card.heartPressure = request.body.heartPressure;
          card.heartillnesses = request.body.heartillnesses;
          card.weight = request.body.weight;
          card.age = request.body.age;
          break;
        case "dentist":
          card.lastVisitDate = request.body.lastVisitDate;
          break;
        case "therapist":
          card.age = request.body.age;
          break;
      }

      card.doctor = doctor;
      const updated = await manager.save(Visit, card);
      const visit = await manager.findOne(Visit, {
        where: { id: updated.id },
        relations: ['user', 'doctor']
      });
      return visit
    })
    return response.json(result)
  }
  catch (error) {
    return response.status(500).json({ message: error.message });
  }
}

async function getVisits(request, response, next) {
  try {
    const cards = await visitRepository.find({
      relations: ["user", "doctor"]
    })
    response.json(cards)
  } catch (error) {
    next(error);
  }
}

module.exports = { createVisit, getVisitById, searchVisit, deleteVisit, updateVisit, getVisits }
