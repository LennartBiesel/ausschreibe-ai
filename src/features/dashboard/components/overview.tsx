import { Bar, ResponsiveContainer, XAxis, YAxis, Line, ComposedChart } from 'recharts'

const ausschreibungenData = [
  {
    name: 'Jan',
    bewerbungen: 12,
    gewonnen: 3,
    auftragsvolumen: 1250000,
  },
  {
    name: 'Feb',
    bewerbungen: 18,
    gewonnen: 5,
    auftragsvolumen: 2100000,
  },
  {
    name: 'Mar',
    bewerbungen: 15,
    gewonnen: 4,
    auftragsvolumen: 1850000,
  },
  {
    name: 'Apr',
    bewerbungen: 22,
    gewonnen: 7,
    auftragsvolumen: 3200000,
  },
  {
    name: 'May',
    bewerbungen: 19,
    gewonnen: 6,
    auftragsvolumen: 2750000,
  },
  {
    name: 'Jun',
    bewerbungen: 25,
    gewonnen: 8,
    auftragsvolumen: 3800000,
  },
  {
    name: 'Jul',
    bewerbungen: 21,
    gewonnen: 6,
    auftragsvolumen: 2950000,
  },
  {
    name: 'Aug',
    bewerbungen: 17,
    gewonnen: 5,
    auftragsvolumen: 2400000,
  },
  {
    name: 'Sep',
    bewerbungen: 23,
    gewonnen: 7,
    auftragsvolumen: 3350000,
  },
  {
    name: 'Oct',
    bewerbungen: 20,
    gewonnen: 6,
    auftragsvolumen: 2850000,
  },
  {
    name: 'Nov',
    bewerbungen: 16,
    gewonnen: 4,
    auftragsvolumen: 1950000,
  },
  {
    name: 'Dec',
    bewerbungen: 14,
    gewonnen: 3,
    auftragsvolumen: 1650000,
  },
]

export function Overview() {
  return (
    <ResponsiveContainer width='100%' height={350}>
      <ComposedChart data={ausschreibungenData}>
        <XAxis
          dataKey='name'
          stroke='#888888'
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          yAxisId='left'
          stroke='#888888'
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
        />
        <YAxis
          yAxisId='right'
          orientation='right'
          stroke='#888888'
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M €`}
        />
        <Bar
          yAxisId='left'
          dataKey='bewerbungen'
          fill='currentColor'
          radius={[4, 4, 0, 0]}
          className='fill-muted opacity-60'
          name='Bewerbungen'
        />
        <Bar
          yAxisId='left'
          dataKey='gewonnen'
          fill='currentColor'
          radius={[4, 4, 0, 0]}
          className='fill-primary'
          name='Gewonnene Aufträge'
        />
        <Line
          yAxisId='right'
          type='monotone'
          dataKey='auftragsvolumen'
          stroke='hsl(var(--destructive))'
          strokeWidth={2}
          dot={{ fill: 'hsl(var(--destructive))', strokeWidth: 2, r: 4 }}
          name='Auftragsvolumen'
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
