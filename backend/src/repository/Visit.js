const { EntitySchema } = require("typeorm");

const Visit = new EntitySchema({
  name: "Visit",
  tableName: "visits",
  columns: {
    id: { type: Number, primary: true, generated: true },
    fullName: {type: String, nullable: false},
    visitDate: { type: Date, nullable: false },
    lastVisitDate: { type: Date, nullable: true },
    description: { type: String, nullable: false },
    heartPressure: { type: String, nullable: true },
    priority: { type: String, nullable: false },
    visitGoal: { type: String, nullable: false },
    weight: { type: Number, nullable: true },
    age: { type: Number, nullable: true },
    heartillnesses: { type: String, nullable: true }
  },
  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: { name: "userID" },
      nullable: false
    },
    doctor: {
      type: "many-to-one",
      target: "Doctor",
      joinColumn: { name: "doctorID" },
      nullable: false
    }
  }
});

module.exports = Visit