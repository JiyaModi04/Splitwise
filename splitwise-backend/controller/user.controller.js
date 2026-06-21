const bcrypt = require("bcrypt");
const {
  createUser,
  emailExistcheck,
  usernameExistcheck,
  saveRefreshtoken,
  getUserByEmail,
  updateRefreshtoken,
  removeRefreshtoken,
} = require("../services/auth.service");
const {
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
  getGroupById,
  deleteGroup,
  getExpenseById,
  deleteExpense,
  getExpenses,
  getGroupExpenses,
  getSplitExpense,
  updatePaymentStatus,
  getGroupSplitExpense,
  updateExpensedetails,
  deleteExpenseSplits,
  addEmployeeDetails,
  addFriendInfo,
  editEmployeeDetails,
  editFriendInfo,
} = require("../services/user.service");
const {
  generateAccesstoken,
  generateRefreshtoken,
  verifyRefreshtoken,
  generateInviteToken,
  verifyInviteToken,
} = require("../utils/token");
const {
  inviteGuestMail,
  sendWelcomemail,
  groupInviteMail,
} = require("../utils/mail");
const {
  validateGroupCredentials,
  validateUserCredentials,
} = require("../validations/user.validation");
const { validateCredentials } = require("../validations/auth.validation");
const SplitExpense = require("../models/split-expense.model");
const {
  checkConfigExist,
  getFieldConfig,
} = require("../services/config.service");
const { configFieldValidate } = require("../validations/config.validation");

const REFRESH_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: true,
  sameSite: "None",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const inviteGuest = async (req, res) => {
  try {
    const { email } = req.body;

    const username = email.split("@")[0];
    const hashedPassword = null;

    const newUser = await createUser(username, email, hashedPassword);

    const result = await getUserByEmail(email);

    if (!result) {
      res.status(401).json({
        message: "User not found",
      });
    }

    const user = result;

    const inviteToken = generateInviteToken({
      id: user.id,
    });

    await inviteGuestMail(email, inviteToken);

    console.log(inviteToken);

    return res.json({
      message: "Invite Token generated",
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

const acceptInvite = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const token = req.params.token;

    console.log(token);

    const error = validateCredentials(req.body);

    if (error) {
      return res.status(400).json({
        message: error,
      });
    }

    const result = await getUserByEmail(email);

    if (!result) {
      res.status(401).json({
        message: "User not found",
      });
    }

    const user = result;

    console.log(user.id);

    const isMatch = await verifyInviteToken(token);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid token",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user.username = username;
    user.email = email;
    user.password = hashedPassword;

    await sendWelcomemail(email, username);

    const accessToken = generateAccesstoken({
      id: user.id,
      email,
    });

    const refreshToken = generateRefreshtoken(user.id);

    await saveRefreshtoken(refreshToken, user.id);

    res.cookie("refreshToken", refreshToken, REFRESH_COOKIE_OPTIONS);

    await user.save();

    return res.status(201).json({
      message: "User Registered Successfully",
      accessToken,
      user: {
        id: user.id,
        username,
        email,
      },
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

const createGroup = async (req, res) => {
  try {
    const { group_name, group_type } = req.body;

    const group_created_by = req.user.id;

    const error = validateGroupCredentials(req.body);

    if (error) {
      return res.status(400).json({
        message: error,
      });
    }

    const newGroup = await createnewGroup(
      group_name,
      group_type,
      group_created_by,
    );

    await createGroupUser(newGroup.group_id, group_created_by);

    return res.status(200).json({
      message: "Group Created SuccessFully",
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

const editGroupdetails = async (req, res) => {
  try {
    const { group_name, group_type } = req.body;

    const group_id = req.params.id;

    const error = validateGroupCredentials(req.body);

    if (error) {
      return res.status(400).json({
        message: error,
      });
    }

    const group = getGroupById(group_id);

    if (group) {
      await updateGroupdetails(group_id, group_name, group_type);
    }

    return res.status(200).json({
      message: "Group details updated SuccessFully",
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

const editExpense = async (req, res) => {
  try {
    const {
      expense_desc,
      expense_amount,
      exp_paidBy,
      expOf_group,
      splitmethod,
      group_members,
    } = req.body;

    const expense_addedBy = req.user.id;

    const expense_id = req.params.expense_id;

    const expense = await getExpenseById(expense_id);

    if (!expense) {
      return res.status(404).json({
        message: "Expense Not Found",
      });
    }

    const user = await getUserByEmail(exp_paidBy);

    if (!user) {
      return res.status(404).json({
        message: "Paid By User Not Found",
      });
    }

    const group = await getGroupByName(expOf_group);

    if (!group) {
      return res.status(404).json({
        message: "Group Not Found",
      });
    }

    const expense_paidBy = user.id;

    const expenseOf_group = group.group_id;

    await updateExpensedetails(
      expense_id,
      expense_desc,
      expense_amount,
      expense_paidBy,
      expense_addedBy,
      expenseOf_group,
    );

    await deleteExpenseSplits(expense_id);

    if (splitmethod == "equally") {
      const count_users = await countUsers(expenseOf_group);

      const split_amount = expense_amount / count_users;

      const group_members = await Members(expenseOf_group, expense_paidBy);

      for (const member of group_members) {
        const split = await splitExp(
          member.user_id,
          member.group_id,
          expense_id,
          split_amount,
          expense_paidBy,
        );
      }
    } else if (splitmethod == "percentage") {
      let totalPercentage = 0;

      group_members.forEach((member) => {
        totalPercentage += member.percentage;
      });

      if (totalPercentage !== 100) {
        return res.status(400).json({
          message: "Percentage must equal 100",
        });
      }

      for (const member of group_members) {
        const result = await checkGroupMember(member.id, expenseOf_group);

        const split_amount = (expense_amount * member.percentage) / 100;

        if (member.id != expense_paidBy) {
          const split = await splitExp(
            member.id,
            expenseOf_group,
            expense_id,
            split_amount,
            expense_paidBy,
          );
        }
      }
    } else {
      for (const member of group_members) {
        const result = await checkGroupMember(member.id, expenseOf_group);

        const split_amount = expense_amount / group_members.length;

        if (member.id != expense_paidBy) {
          const split = await splitExp(
            member.id,
            expenseOf_group,
            expense_id,
            split_amount,
            expense_paidBy,
          );
        }
      }
    }

    return res.status(200).json({
      message: "Expense Updated Successfully",
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

const removeGroup = async (req, res) => {
  try {
    const group_id = req.params.id;

    const group = await getGroupById(group_id);

    if (!group) {
      return res.status(404).json({
        message: "Group Not Found",
      });
    }

    const group_expense = await getGroupSplitExpense(group_id);

    console.log(group_expense);

    if (!group_expense) {
      await deleteGroup(group_id);

      return res.status(200).json({
        message: "Group destroyed SuccessFully",
      });
    }

    return res.status(400).json({
      message: "Group Expenses Not Settled",
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

const groupInvite = async (req, res) => {
  try {
    const { email, group_name } = req.body;

    let user = await getUserByEmail(email);

    if (!user) {
      const username = email.split("@")[0];
      const hashedPassword = null;

      user = await createUser(username, email, hashedPassword);
    }

    console.log(user.id);

    const inviteToken = generateInviteToken({
      id: user.id,
    });

    const group = await getGroupByName(group_name);

    await groupInviteMail(email, inviteToken, group.group_id);

    console.log(inviteToken);

    return res.json({
      message: "Group Invite Token generated",
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

const acceptGroupinvite = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const { token, group: group_id } = req.params;

    console.log(token);
    console.log(group_id);

    const error = validateCredentials(req.body);

    if (error) {
      return res.status(400).json({
        message: error,
      });
    }

    const isMatch = await verifyInviteToken(token);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid token",
      });
    }

    let user = await getUserByEmail(email);

    if (user && user.password) {
      const existingMember = await checkGroupMember(group_id, user.id);

      if (existingMember) {
        return res.status(400).json({
          message: "User already exists in group",
        });
      }

      await createGroupUser(group_id, user.id);

      return res.status(200).json({
        message: "existing user added to group",
      });
    }

    if (!user) {
      return res.status(404).json({
        message: "invite user not found",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user.username = username;
    user.email = email;
    user.password = hashedPassword;

    await sendWelcomemail(email, username);

    const accessToken = generateAccesstoken({
      id: user.id,
      email,
    });

    const refreshToken = generateRefreshtoken(user.id);

    await saveRefreshtoken(refreshToken, user.id);

    res.cookie("refreshToken", refreshToken, REFRESH_COOKIE_OPTIONS);

    await user.save();

    await createGroupUser(group_id, user.id);

    res.status(201).json({
      message: "User Registered Successfully",
      accessToken,
      user: {
        id: user.id,
        username,
        email,
      },
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

const createGroupLink = async (req, res) => {
  try {
    const { group_name, group_type } = req.body;

    const user_id = req.user.id;

    const error = validateGroupCredentials(req.body);

    if (error) {
      return res.status(400).json({
        message: error,
      });
    }

    const findExistingGroup = await searchGroup(group_name, group_type);

    if (!findExistingGroup) {
      return res.json({
        message: "Group do not exists",
      });
    }

    const groupInvite_link = `http://localhost:5000/user/${group_name}`;

    await updateGroupLink(groupInvite_link, group_name);

    return res.status(200).json({
      message: "Group Link Created",
      groupInvite_link,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

const redirectGroupLink = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const group_name = req.params.group_name;

    const error = validateCredentials(req.body);

    if (error) {
      return res.status(400).json({
        message: error,
      });
    }

    let user = await getUserByEmail(email);

    const result = await getGroupByName(group_name);

    const data = result;

    if (user && user.password) {
      const existingMember = await checkGroupMember(data.group_id, user.id);

      if (existingMember) {
        return res.status(400).json({
          message: "User already exists in group",
        });
      }

      await createGroupUser(data.group_id, user.id);

      return res.status(200).json({
        message: "existing user added to group",
      });
    }

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user.username = username;
    user.email = email;
    user.password = hashedPassword;

    await sendWelcomemail(email, username);

    const accessToken = generateAccesstoken({
      id: user.id,
      email,
    });

    const refreshToken = generateRefreshtoken(user.id);

    await saveRefreshtoken(refreshToken, user.id);

    res.cookie("refreshToken", refreshToken, REFRESH_COOKIE_OPTIONS);

    await user.save();

    res.status(201).json({
      message: "User Registered Successfully",
      accessToken,
      user: {
        id: user.id,
        username,
        email,
      },
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

const createExpense = async (req, res) => {
  try {
    const {
      expense_desc,
      expense_amount,
      exp_paidBy,
      expOf_group,
      splitmethod,
      group_members,
    } = req.body;

    const expense_addedBy = req.user.id;

    const user = await getUserByEmail(exp_paidBy);

    const result = await getGroupByName(expOf_group);

    const expense_paidBy = user.id;

    const expenseOf_group = result.group_id;

    const Expense = await addExpense(
      expense_desc,
      expense_amount,
      expense_paidBy,
      expense_addedBy,
      expenseOf_group,
    );

    if (splitmethod == "equally") {
      const count_users = await countUsers(expenseOf_group);

      const split_amount = expense_amount / count_users;

      const group_members = await Members(expenseOf_group, expense_paidBy);

      for (const member of group_members) {
        const split = await splitExp(
          member.user_id,
          member.group_id,
          Expense.expense_id,
          split_amount,
          expense_paidBy,
        );
      }
    } else if (splitmethod == "percentage") {
      let totalPercentage = 0;

      group_members.forEach((member) => {
        totalPercentage += member.percentage;
      });

      if (totalPercentage !== 100) {
        return res.status(400).json({
          message: "Percentage must equal 100",
        });
      }

      for (const member of group_members) {
        const result = await checkGroupMember(member.id, expenseOf_group);

        const split_amount = (expense_amount * member.percentage) / 100;

        if (member.id != expense_paidBy) {
          const split = await splitExp(
            member.id,
            expenseOf_group,
            Expense.expense_id,
            split_amount,
            expense_paidBy,
          );
        }
      }
    } else {
      for (const member of group_members) {
        const result = await checkGroupMember(member.id, expenseOf_group);

        const split_amount = expense_amount / group_members.length;

        if (member.id != expense_paidBy) {
          const split = await splitExp(
            member.id,
            expenseOf_group,
            Expense.expense_id,
            split_amount,
            expense_paidBy,
          );
        }
      }
    }

    return res.status(200).json({
      message: "Expense Added SuccessFully",
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

const markAsPaid = async (req, res) => {
  try {
    const split_id = req.params.split_id;

    const user_id = req.user.id;

    const splitExpense = await getSplitExpense(split_id, user_id);

    if (!splitExpense) {
      return res.status(404).json({
        message: "Split Expense not found",
      });
    }

    if (splitExpense.payment_status == "pending") {
      await updatePaymentStatus(split_id, user_id);

      return res.status(200).json({
        message: "Payment Status Updated Successfully",
      });
    }

    return res.status(400).json({
      message: "Already Paid",
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

const removeExpense = async (req, res) => {
  try {
    const expense_id = req.params.id;

    const expense = getExpenseById(expense_id);

    if (expense) {
      await deleteExpense(expense_id);
    }

    return res.status(200).json({
      message: "Expense destroyed SuccessFully",
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

const getUserExpenses = async (req, res) => {
  try {
    const user_id = req.user.id;

    const result = await getExpenses(user_id);

    return res.status(200).json({
      message: "Expenses fetched successfully",

      Expenses: result,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Error loading Expenses",
    });
  }
};

const getGroupexpense = async (req, res) => {
  try {
    const group_id = req.params.group_id;

    const result = await getGroupExpenses(group_id);

    return res.status(200).json({
      message: "Group Expenses fetched successfully",

      Expenses: result,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Error loading Group Expenses",
    });
  }
};

const simplifyDebts = async (req, res) => {
  try {
    const user_id = req.user.id;

    const expenses = await getExpenses(user_id);

    let total_amount = 0;

    for (const expense of expenses) {
      total_amount += Number(expense.split_amount);
    }

    return res.status(200).json({
      message: "Debts Simplified",
      Expenses: total_amount,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Error loading Expenses",
    });
  }
};

const addEmployee = async (req, res) => {
  try {
    const { id, name, email, attributes } = req.body;

    const error = validateUserCredentials(name, email);

    if (error) {
      return res.status(400).json({
        message: error,
      });
    }

    const configs = await getFieldConfig("employee_details");

    const validate = configFieldValidate(configs, attributes || {});

    if (validate) {
      return res.status(400).json({
        message: validate.message,
      });
    }

    if (id) {
      await editEmployeeDetails(id, name, email, attributes);

      return res.status(200).json({
        message: "Employee Updated Successfully",
      });
    }

    await addEmployeeDetails(name, email, attributes);

    return res.status(201).json({
      message: "Employee Added Successfully",
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Error adding employee",
    });
  }
};

const addFriend = async (req, res) => {
  try {
    const { name, email, attributes } = req.body;

    const error = validateUserCredentials(name, email);

    if (error) {
      return res.status(400).json({
        message: error,
      });
    }

    const validate = await configFieldValidate(attributes);

    if (validate) {
      return res.status(400).json({
        message: validate,
      });
    }

    if (id) {
      await editFriendInfo(id, name, email, attributes);

      return res.status(200).json({
        message: "Friend Updated Successfully",
      });
    }

    await addFriendInfo(name, email, attributes);

    return res.status(201).json({
      message: "Friend Added Successfully",
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Error adding friend",
    });
  }
};

module.exports = {
  inviteGuest,
  acceptInvite,
  createGroup,
  groupInvite,
  acceptGroupinvite,
  createGroupLink,
  redirectGroupLink,
  createExpense,
  editGroupdetails,
  removeGroup,
  removeExpense,
  getUserExpenses,
  getGroupexpense,
  markAsPaid,
  editExpense,
  simplifyDebts,
  addEmployee,
  addFriend,
};
