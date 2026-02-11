let stockData = []; // temporary storage (server memory)

exports.handler = async (event) => {
  if (event.httpMethod === "POST") {
    const data = JSON.parse(event.body);

    stockData.push(data);

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Stock saved successfully!",
        data: stockData
      })
    };
  }

  return {
    statusCode: 405,
    body: "Method Not Allowed"
  };
};
