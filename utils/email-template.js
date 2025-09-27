export const generateEmailTemplate = ({
  userName,
  subscriptionName,
  renewalDate,
  planName,
  price,
  paymentMethod,
  accountSettingsLink,
  supportLink,
  daysLeft,
}) => `
<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width:600px; margin:auto; border-radius:8px; overflow:hidden; border:1px solid #ddd; background-color:#f9f9f9;">
  <table width="100%" cellspacing="0" cellpadding="0">
    <tr>
      <td style="background-color:#4a90e2; text-align:center; padding:20px;">
        <p style="font-size:35px; font-weight:bold; color:#fff; margin:0;">SubDub</p>
      </td>
    </tr>
  </table>

  <div style="padding:20px;">
    <p style="font-size:18px;">Hi ${userName},</p>
    <p>Your subscription <strong>${subscriptionName}</strong> (${planName}) will renew 
      <strong>${daysLeft === 0 ? "today" : daysLeft === 1 ? "tomorrow" : `in ${daysLeft} days`}</strong> 
      on <strong>${renewalDate}</strong>.
    </p>

    <div style="background-color:#dbefff; padding:15px; border-radius:8px; margin:15px 0;">
      <ul style="list-style:none; padding:0; margin:0; line-height:1.6;">
        <li style="margin-bottom:8px;"><strong>Plan Name:</strong> ${planName}</li>
        <li style="margin-bottom:8px;"><strong>Price:</strong> ${price}</li>
        <li style="margin-bottom:8px;"><strong>Payment Method:</strong> ${paymentMethod}</li>
      </ul>
    </div>

    <p>You can manage your subscription 
      <a href="${accountSettingsLink}" style="color:#4a90e2; text-decoration:none;">here</a> 
      or contact support 
      <a href="${supportLink}" style="color:#4a90e2; text-decoration:none;">here</a>.
    </p>

    <p style="margin-top:20px;">Thanks for staying with us,</p>
    <p><strong>The SubDub Team</strong></p>
  </div>

  <div style="background-color:#f1f1f1; text-align:center; padding:15px; font-size:12px; color:#555;">
    <p>123 Maple Street, San Francisco, CA 94107, USA</p>
    <p>
      <a href="#" style="color:#4a90e2; text-decoration:none;">Unsubscribe</a> | 
      <a href="#" style="color:#4a90e2; text-decoration:none;">Privacy Policy</a> | 
      <a href="#" style="color:#4a90e2; text-decoration:none;">Terms of Service</a>
    </p>
  </div>
</div>
`

export const emailTemplates = [
  {
    label: "7 days before reminder",
    generateSubject: (data) =>
      `⏳ ${data.subscriptionName} Renews in 7 Days - Stay Subscribed!`,
    generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 7 }),
  },
  {
    label: "5 days before reminder",
    generateSubject: (data) =>
      `🔔 ${data.subscriptionName} Renews in 5 Days - Don't Miss Out!`,
    generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 5 }),
  },
  {
    label: "3 days before reminder",
    generateSubject: (data) =>
      `📅 ${data.subscriptionName} Renewal Just 3 Days Away!`,
    generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 3 }),
  },
  {
    label: "2 days before reminder",
    generateSubject: (data) =>
      `⚡ Only 2 Days Left: ${data.subscriptionName} Renewal Coming Soon`,
    generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 2 }),
  },
  {
    label: "1 day before reminder",
    generateSubject: (data) =>
      `⏰ ${data.subscriptionName} Renews Tomorrow - Get Ready!`,
    generateBody: (data) => generateEmailTemplate({ ...data, daysLeft: 1 }),
  },
];
