class PaymentModel {
	constructor(data = {}) {
		this.reference = data.reference;
		this.amount = Number(data.amount || 0);
		this.account_number = data.account_number;
		this.bank_name = data.bank_name;
		this.account_name = data.account_name || null;
		this.authorization_url = data.authorization_url;
		this.access_code = data.access_code;
		this.expires_at = data.expires_at;
	}

	static fromPaystackCharge(paystackData, amount) {
		const transfer = paystackData?.bank_transfer || {};
		const authorization = paystackData?.authorization || {};
		const displayText = String(transfer.display_text || paystackData?.display_text || '').trim();
		const numberFromText = displayText.match(/(\d{10})/)?.[1] || null;
		const bankFromText = displayText.split(/\s+-\s+\d{10}/)[0]?.trim() || null;
		const accountNumber =
			transfer.account_number ||
			authorization.receiver_bank_account_number ||
			authorization.account_number ||
			numberFromText;
		const bankName =
			transfer.bank_name ||
			authorization.receiver_bank ||
			authorization.bank ||
			bankFromText ||
			paystackData?.bank?.name ||
			'Paystack Bank Transfer';
		const expiresAt =
			transfer.account_expires_at ||
			transfer.expires_at ||
			authorization.account_expiration ||
			paystackData?.expires_at ||
			new Date(Date.now() + 30 * 60 * 1000).toISOString();

		return new PaymentModel({
			reference: paystackData.reference,
			amount,
			account_number: accountNumber,
			bank_name: bankName,
			account_name: transfer.account_name || null,
			authorization_url: paystackData.authorization_url,
			access_code: paystackData.access_code,
			expires_at: expiresAt,
		});
	}
}

module.exports = PaymentModel;
