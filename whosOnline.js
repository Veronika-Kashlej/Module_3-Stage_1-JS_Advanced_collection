const whosOnline = (friends) => {
  const report = {};

  for (const friend of friends) {
    let status = friend.status;

    if (status === "online" && friend.lastActivity > 10) {
      status = "away";
    }

    if (status in report) {
      report[status].push(friend.username);
    } else {
      report[status] = [friend.username];
    }
  }

  return report;
};
