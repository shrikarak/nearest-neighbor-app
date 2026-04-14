// Custom implementation of k-Nearest Neighbors
function euclideanDistance(pointA, pointB, features) {
  let sum = 0;
  for (const feature of features) {
    const valA = parseFloat(pointA[feature]) || 0;
    const valB = parseFloat(pointB[feature]) || 0;
    sum += Math.pow(valA - valB, 2);
  }
  return Math.sqrt(sum);
}

function getNearestNeighbors(dataPoints, targetPoint, features, k) {
  const distances = dataPoints.map(point => {
    return {
      point: point.features,
      distance: euclideanDistance(point.features, targetPoint, features)
    };
  });
  
  // Sort by distance ascending
  distances.sort((a, b) => a.distance - b.distance);
  
  // Return top k
  return distances.slice(0, k).map(item => item.point);
}

module.exports = {
  getNearestNeighbors
};
