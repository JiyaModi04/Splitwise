// const cron = require("node-cron");
// const { getUserById } = require("../services/auth.service");
// const { getGroupAllSplitExpense } = require("../services/user.service");
// const nodemailer = require("nodemailer");

// const transporter = nodemailer.createTransport({

//     service : "gmail",
//     auth : {
//         user : "jiyamodi2004@gmail.com",
//         pass : "xlynqwrvnjywcivi"
//     }
// });

// const PaymentReminderMail = async (email) => {
        
//             await transporter.sendMail({
//                 from: "jiyamodi2004@gmail.com",
//                 to: email,
//                 subject: "Payment Reminder",
//                 html:`<h2>Splitwise Pending Due</h2>
//                         <p>Pay your all dues on splitwise</p>`
//             });
        
//         };

// cron.schedule("* * * * *", async()=> {

//     console.log("Running Payment Reminder Cron");

//     try{

//         const pendingExpenses = await getGroupAllSplitExpense();

//         for(const expense of pendingExpenses){

//             console.log("Reminder send to : ",expense.user_id);

//             const user = await getUserById(expense.user_id)

//             await PaymentReminderMail(user.email);
//         }

//     }catch(err){

//         console.log(err);

//     }

// });