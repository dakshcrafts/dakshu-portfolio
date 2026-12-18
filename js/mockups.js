/**
 * Source-Accurate Interactive Preview for dakshcrafts/Payment-Foam
 *
 * Reproduces the exact HTML5 structure (Payment_Foam.html) and CSS styling
 * (payment.css) inside an isolated iframe srcdoc so styles never leak and native
 * HTML5 validation works identically to the repository.
 */

export const PAYMENT_FOAM_SRCDOC = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Payment Form — Payment-Foam</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: Verdana, Geneva, Tahoma, sans-serif;
      margin: 10px 12px;
      font-size: clamp(13px, 2.2vw, 15px);
      padding: 2px;
      background: #ffffff;
      color: #111111;
    }
    .container {
      background-color: #f2f2f2;
      padding: 8px 16px 16px 16px;
      border: 1px solid lightgray;
      border-radius: 4px;
      max-width: 100%;
    }
    input[type="text"],
    input[type="email"],
    input[type="number"],
    input[type="password"],
    input[type="date"],
    select,
    textarea {
      width: 100%;
      max-width: 100%;
      padding: 9px 11px;
      border: 1px solid #ccc;
      border-radius: 5px;
      margin: 6px 0 10px 0;
      font-family: inherit;
      font-size: 14px;
      background: #ffffff;
    }
    fieldset {
      border: 1px solid #ccc;
      background-color: #fff;
      padding: 8px 14px;
      margin-bottom: 10px;
    }
    fieldset p {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin: 4px 16px 4px 0;
    }
    .main_heading {
      text-align: center;
      margin: 10px 0 12px;
    }
    input[type="submit"] {
      background-color: #0004ffc2;
      color: white;
      padding: 12px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      width: 100%;
      font-size: large;
      font-family: inherit;
      margin-top: 6px;
    }
    input[type="submit"]:hover {
      background-color: #4caf84;
    }
    .repo-note {
      font-size: 12px;
      color: #555;
      background: #e9e9e9;
      padding: 6px 10px;
      border-radius: 4px;
      margin: 6px 0 12px;
    }
    .preview-feedback {
      display: none;
      margin-top: 12px;
      padding: 10px 12px;
      border-radius: 4px;
      background: #e7f6ec;
      border: 1px solid #4caf84;
      color: #14532d;
      font-size: 13px;
    }
    .preview-feedback.is-visible {
      display: block;
    }
  </style>
</head>
<body>
  <div class="container">
    <form id="payment-foam-form">
      <h1 class="main_heading">Payment Form</h1>
      <hr>
      <h2>Contact Information</h2>
      <p>Name: <input required type="text" name="name" placeholder="Daksh Sharma"></p>

      <fieldset>
        <legend>Gender</legend>
        <p>Male <input required type="radio" name="gender" id="Male" value="Male"></p>
        <p>Female <input required type="radio" name="gender" id="Female" value="Female"></p>
        <p>Other <input required type="radio" name="gender" id="Other" value="Other"></p>
      </fieldset>

      <p>Address:<textarea name="address" id="address" rows="4" cols="40" placeholder="Enter Your Address"></textarea></p>
      <p>Email: <input required type="email" name="email" placeholder="dakshsharma5280@gmail.com" id="email"></p>
      <p>Pincode <input required type="number" name="pincode" placeholder="123456" id="pincode"></p>

      <hr>
      <h2>Payment Information</h2>
      <p>Accepted Cards</p>
      <p class="repo-note">Visa · RuPay · MasterCard (Original repo references local <code>work/*.jpg</code> card icons not uploaded to GitHub.)</p>

      <p>Crad Type:
        <select required name="card_type" id="card_type">
          <option value="">--Slect A Card Type--</option>
          <option value="Visa">Visa</option>
          <option value="Rupe">Rupe</option>
          <option value="MasterCard">MasterCard</option>
        </select>
      </p>

      <p>Card Number: <input required type="number" name="card_number" placeholder="1111-2222-3333-4444" id="card_number"></p>
      <p>Expiration Date: <input required type="date" name="exp_date" id="exp_date"></p>
      <p>CVV: <input required type="password" name="cvv" placeholder="123" id="cvv"></p>

      <input type="submit" value="Pay Now">
      <div id="preview-feedback" class="preview-feedback" role="status"></div>
    </form>
  </div>
  <script>
    document.getElementById('payment-foam-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var box = document.getElementById('preview-feedback');
      var name = this.elements['name'].value;
      var cardType = this.elements['card_type'].value;
      box.textContent = 'HTML5 validation passed for ' + name + ' (' + cardType + '). Static Payment-Foam replica — no payment processing is connected.';
      box.classList.add('is-visible');
    });
  </script>
</body>
</html>`;

export function initProjectMockups(soundEngine) {
  const expandBtn = document.getElementById('expand-payment-foam-btn');
  const modal = document.getElementById('payment-modal');
  const closeBtn = document.getElementById('payment-modal-close');
  const modalFrame = document.getElementById('payment-modal-iframe');

  if (!expandBtn || !modal || !closeBtn || !modalFrame) return;

  let lastTrigger = null;

  function close() {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    lastTrigger?.focus();
  }

  expandBtn.addEventListener('click', () => {
    lastTrigger = expandBtn;
    modalFrame.srcdoc = PAYMENT_FOAM_SRCDOC;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
    soundEngine?.playClick(580);
  });

  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}
