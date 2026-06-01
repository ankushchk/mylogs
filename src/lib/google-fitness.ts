export interface DailyFitness {
  date: string;
  steps: number;
  calories: number;
  distanceKm: number;
  activeMinutes: number;
}

export async function getDailyFitness(accessToken: string, days: number = 7): Promise<DailyFitness[]> {
  const endTime = new Date();
  const startTime = new Date();
  startTime.setDate(startTime.getDate() - days);

  const response = await fetch('https://www.googleapis.com/fitness/v1/users/me/dataset:aggregate', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      aggregateBy: [
        { dataTypeName: 'com.google.step_count.delta' },
        { dataTypeName: 'com.google.calories.expended' },
        { dataTypeName: 'com.google.active_minutes' }
      ],
      bucketByTime: { durationMillis: 86400000 },
      startTimeMillis: startTime.getTime(),
      endTimeMillis: endTime.getTime(),
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Google Fitness API Error:', errorText);
    throw new Error(`Google API Error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();

  const results: DailyFitness[] = data.bucket.map((bucket: any) => {
    let steps = 0;
    let calories = 0;
    let distanceKm = 0;
    let activeMinutes = 0;

    if (bucket.dataset) {
      bucket.dataset.forEach((ds: any) => {
        const sourceId = ds.dataSourceId || '';
        const point = ds.point[0];
        
        if (point && point.value && point.value[0]) {
          const val = point.value[0];
          const num = val.intVal || val.fpVal || 0;
          
          if (sourceId.includes('step_count')) {
            steps = Math.round(num);
          } else if (sourceId.includes('calories')) {
            calories = Math.round(num);
          } else if (sourceId.includes('distance')) {
            distanceKm = Number((num / 1000).toFixed(2));
          } else if (sourceId.includes('active_minutes') || sourceId.includes('move_minutes')) {
            activeMinutes = Math.round(num);
          }
        }
      });
    }

    const date = new Date(parseInt(bucket.startTimeMillis)).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });

    return {
      date,
      steps,
      calories,
      distanceKm,
      activeMinutes
    };
  });

  return results;
}
