const sequelize = require("../config/db");
const User = require("../models/user.model");
const Group = require("../models/group.model");
const GroupUsers = require("../models/group-users.model");
const Expense = require("../models/expense.model");
const { Op } = require("sequelize");
const SplitExpense = require("../models/split-expense.model");
const employee_details = require("../models/employee_details.model");
const friend_info = require("../models/friend_info.model");

const createnewGroup = async (group_name, group_type, group_created_by) => {
  const group = await Group.create({
    group_name: group_name,
    group_type: group_type,
    group_created_by: group_created_by,
  });

  return group;
};

const getGroupByName = async (group_name) => {
  return await Group.findOne({
    where: { group_name },
  });
};

const getGroupById = async (group_id) => {
  return await Group.findOne({
    where: { group_id },
  });
};

const createGroupUser = async (group_id, user_id) => {
  const groupUser = await GroupUsers.create({
    group_id: group_id,
    user_id: user_id,
  });

  return groupUser;
};

const checkGroupMember = async (group_id, user_id) => {
  return await GroupUsers.findOne({
    where: {
      [Op.and]: [{ group_id }, { user_id }],
    },
  });
};

const searchGroup = async (group_name, group_type) => {
  return await Group.findOne({
    where: {
      [Op.and]: [{ group_name }, { group_type }],
    },
  });
};

const updateGroupdetails = async (group_id, group_name, group_type) => {
  return await Group.update(
    { group_name: group_name, group_type: group_type },
    {
      where: { group_id },
    },
  );
};

const updateExpensedetails = async (
  expense_id,
  expense_desc,
  expense_amount,
  expense_paidBy,
  expense_addedBy,
  expenseOf_group,
) => {
  return await Expense.update(
    {
      expense_desc: expense_desc,
      expense_amount: expense_amount,
      expense_paidBy: expense_paidBy,
      expense_addedBy: expense_addedBy,
      expenseOf_group: expenseOf_group,
    },
    {
      where: { expense_id },
    },
  );
};

const deleteExpenseSplits = async (expense_id) => {
  return await SplitExpense.destroy({
    where: { expense_id },
  });
};

const deleteGroup = async (group_id) => {
  return await Group.destroy({
    where: { group_id },
  });
};

const updateGroupLink = async (joingroup_link, group_name) => {
  return await Group.update(
    { joingroup_link: joingroup_link },
    {
      where: { group_name },
    },
  );
};

const addExpense = async (
  expense_desc,
  expense_amount,
  expense_paidBy,
  expense_addedBy,
  expenseOf_group,
) => {
  const expense = await Expense.create({
    expense_desc: expense_desc,
    expense_amount: expense_amount,
    expense_paidBy: expense_paidBy,
    expense_addedBy: expense_addedBy,
    expenseOf_group: expenseOf_group,
  });

  return expense;
};

const getExpenseById = async (expense_id) => {
  return await Expense.findOne({
    where: { expense_id },
  });
};

const deleteExpense = async (expense_id) => {
  return await Expense.destroy({
    where: { expense_id },
  });
};

const countUsers = async (expenseOf_group) => {
  const count_users = await GroupUsers.count({
    where: {
      group_id: expenseOf_group,
    },
  });

  return count_users;
};

const Members = async (expenseOf_group, expense_paidBy) => {
  const members = await GroupUsers.findAll({
    where: {
      group_id: expenseOf_group,
      user_id: {
        [Op.not]: expense_paidBy,
      },
    },
  });

  return members;
};

const splitExp = async (
  user_id,
  group_id,
  expense_id,
  split_amount,
  pay_to,
) => {
  const Exp = await SplitExpense.create({
    user_id: user_id,
    group_id: group_id,
    expense_id: expense_id,
    split_amount: split_amount,
    pay_to: pay_to,
  });

  return Exp;
};

const addEmployeeDetails = async (name, email, attributes) => {
  const detail = await employee_details.create({
    name: name,
    email: email,
    attributes: attributes,
  });

  return detail;
};

const editEmployeeDetails = async (id, name, email, attributes) => {
  return await employee_details.update(
    { name: name, email: email, attributes: attributes },
    { where: { id } },
  );
};

const addFriendInfo = async (name, email, attributes) => {
  const detail = await friend_info.create({
    name: name,
    email: email,
    attributes: attributes,
  });

  return detail;
};

const editFriendInfo = async (id, name, email, attributes) => {
  return await friend_info.update(
    { name: name, email: email, attributes: attributes },
    { where: { id } },
  );
};

const getExpenses = async (user_id) => {
  return await SplitExpense.findAll({
    where: { user_id },
  });
};

const getGroupExpenses = async (expenseOf_group) => {
  return await Expense.findAll({
    where: { expenseOf_group },
  });
};

const getSplitExpense = async (id, user_id) => {
  return await SplitExpense.findOne({
    where: {
      [Op.and]: [{ id }, { user_id }],
    },
  });
};

const updatePaymentStatus = async (id, user_id) => {
  return await SplitExpense.update(
    {
      payment_status: "paid",
      paid_at: new Date(),
    },
    {
      where: {
        [Op.and]: [{ id }, { user_id }],
      },
    },
  );
};

const getGroupSplitExpense = async (group_id) => {
  return await SplitExpense.findOne({
    where: {
      group_id,
      payment_status: "pending",
    },
  });
};

const getGroupAllSplitExpense = async () => {
  return await SplitExpense.findAll({
    where: {
      payment_status: "pending",
    },
  });
};

module.exports = {
  createnewGroup,
  getGroupByName,
  createGroupUser,
  checkGroupMember,
  searchGroup,
  updateGroupLink,
  addExpense,
  countUsers,
  splitExp,
  Members,
  updateGroupdetails,
  deleteGroup,
  getGroupById,
  getExpenseById,
  deleteExpense,
  getExpenses,
  getGroupExpenses,
  getSplitExpense,
  updatePaymentStatus,
  getGroupSplitExpense,
  getGroupAllSplitExpense,
  updateExpensedetails,
  deleteExpenseSplits,
  addEmployeeDetails,
  addFriendInfo,
  editEmployeeDetails,
  editFriendInfo,
};
