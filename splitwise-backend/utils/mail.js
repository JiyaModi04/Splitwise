const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({

    service : "gmail",
    auth : {
        user : "jiyamodi2004@gmail.com",
        pass : "xlynqwrvnjywcivi"
    }
});

const sendWelcomemail = async (email, username) => {

    await transporter.sendMail({
    from: "jiyamodi2004@gmail.com",
    to: email,
    subject: "Welcome to Splitwise",
    html: `
    <div style="
        font-family: Arial, sans-serif;
        background: #f4f7fb;
        padding: 40px 20px;
    ">
        <div style="
            max-width: 600px;
            margin: auto;
            background: white;
            border-radius: 18px;
            overflow: hidden;
            box-shadow: 0 8px 25px rgba(0,0,0,0.12);
        ">
            <div style="
                background: linear-gradient(135deg, #4f46e5, #7c3aed);
                color: white;
                text-align: center;
                padding: 35px;
            ">
                <h1 style="margin:0; font-size:32px;">
                    Welcome to Splitwise
                </h1>
                <p style="margin-top:10px; opacity:0.9;">
                    Expense sharing made simple
                </p>
            </div>

            <!-- Body -->
            <div style="padding:40px;">
                <h2 style="color:#222;">
                    Hi ${username},
                </h2>

                <p style="
                    color:#555;
                    font-size:16px;
                    line-height:1.8;
                ">
                    Your account has been created successfully.
                    You're now ready to split expenses, track balances,
                    and manage shared payments effortlessly.
                </p>

                <p style="
                    color:#666;
                    font-size:15px;
                    line-height:1.7;
                ">
                    We're excited to have you with us
                </p>

                <p style="
                    margin-top:30px;
                    color:#333;
                    font-weight:bold;
                ">
                    — Team Splitwise
                </p>
            </div>

            <div style="
                background:#f9fafb;
                text-align:center;
                padding:20px;
                color:#888;
                font-size:13px;
            ">
                @ 2026 Splitwise. All rights reserved.
            </div>
        </div>
    </div>
    `
});
};

const resetPasswordMail = async (email, resetToken) => {

    const queryParams = `?token=${resetToken}`;

    await transporter.sendMail({
        from: "jiyamodi2004@gmail.com",
        to: email,
        subject: "Reset Password",
        html:`<h2>Password Reset</h2>
                <p>Click below to reset password</p>
                <a href="http://localhost:5000/reset-password/${queryParams}">
                    Reset Password
                </a>
                <p>Expires in 15 minutes</p>`
    });

};

const inviteGuestMail = async (email, inviteToken) => {

    const queryParams = `?token=${inviteToken}`;

    await transporter.sendMail({
        from: "jiyamodi2004@gmail.com",
        to: email,
        subject: "Invite to Splitwise",
        html:`<h2>Invite link</h2>
                <p>Click below to join splitwise</p>
                <a href="http://localhost:5000/join-splitwise/${queryParams}">
                    Invite Link
                </a>
                <p>Expires in 30 minutes</p>`
    });

};

const groupInviteMail = async (email, inviteToken, group_id) => {

    const queryParams = `?token=${inviteToken}&group=${group_id}`;

    await transporter.sendMail({
        from: "jiyamodi2004@gmail.com",
        to: email,
        subject: "Join group on Splitwise",
        html:`<h2>Invite link</h2>
                <p>Click below to join splitwise group</p>
                <a href="http://localhost:5000/join-group-splitwise/${queryParams}">
                    Invite Link
                </a>
                <p>Expires in 30 minutes</p>`
    });

};


module.exports = { sendWelcomemail, resetPasswordMail, inviteGuestMail, groupInviteMail };