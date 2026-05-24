const { EntitySchema } = require("typeorm");

const Doctor = new EntitySchema({
  name: "Doctor",
  tableName: "doctors",
  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String, nullable: false },
    speciality: { type: String, nullable: false }
  },
  relations: {
    visits: {
      type: "one-to-many",
      target: "Visit",
      inverseSide: "doctor"
    }
  }
});

module.exports = Doctor