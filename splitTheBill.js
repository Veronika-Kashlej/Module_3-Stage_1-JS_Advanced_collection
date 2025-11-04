function splitTheBill(obj) {
  const values = Object.values(obj);
  const sumValues = values.reduce((acc, num) => acc + num, 0);
  const budgetPerOne = sumValues / values.length;
  const splitedBillGroup = { ...obj };

  for (const key in splitedBillGroup) {
    splitedBillGroup[key] = Math.round((obj[key] - budgetPerOne) * 100) / 100;
  }

  return splitedBillGroup;
}
