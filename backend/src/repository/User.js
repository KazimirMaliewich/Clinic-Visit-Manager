const { EntitySchema } = require("typeorm");

const User = new EntitySchema({
  name: "User",
  tableName: "users",
  columns: {
    id: {
      type: Number,
      primary: true,
      generated: true,
    },
    fullName: {
      type: String,
      nullable: false,
    },
    email: {
      type: String,
      unique: true,
      nullable: false,
    },
    password: {
      type: String,
      nullable: false,
      select: false
    },
    phoneNumber: {
      type: String,
      nullable: true,
    },
  },
  relations: {
    visits: {
      type: "one-to-many",
      target: "Visit",
      inverseSide: "user",
    },
  },
});

module.exports = User;
