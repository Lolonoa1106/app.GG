import {Options} from 'highcharts'

export const chartFontStyle = {
  color: 'rgba(var(--bc-dark), var(--o1))',
  fontSize: '12px',
  fontFamily: `'Inter', 'Noto Sans KR', sans-serif`,
}

export const legendOptions: Options['legend'] = {
  useHTML: true,
  itemStyle: chartFontStyle,
  itemHiddenStyle: {
    ...chartFontStyle,
    textDecoration: 'none',
    color: 'rgba(var(--bc-dark), var(--o02))',
  },
  navigation: {
    activeColor: 'var(--bc-buttonBorderActive)',
    inactiveColor: 'var(--bc-buttonDisable)',
    style: chartFontStyle,
    enabled: false,
  },
}
