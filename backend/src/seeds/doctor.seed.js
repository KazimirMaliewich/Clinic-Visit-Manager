const { AppDataSource } = require("../data-source.js");
const Doctor = require("../repository/Doctor.js");

const seedDoctors = async () => {
    const repo = AppDataSource.getRepository(Doctor);
    const doctorsCount = await repo.count();

    if (doctorsCount > 0) {
        console.log("Doctors already exist — skipping seed");
        return;
    }
    const doctors = [
        { name: "Dr. House", speciality: "cardiologist" },
        { name: "Dr. Strange", speciality: "dentist" },
        { name: "Dr. Who", speciality: "therapist" },
    ];

    await repo.insert(doctors);

    console.log("Doctors seeded");
};
module.exports = seedDoctors