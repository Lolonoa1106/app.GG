import { merge } from 'lodash-es'
import { DateTime } from 'luxon'
import { currencyFormatter, useXangleChart } from 'xangle-charts'

import { getPrimaryColor } from '~/utils/style'

export const explorerFontStyle = {
  color: 'rgba(0, 0, 0, 0.4)',
  fontSize: '12px',
  fontFamily: '\'Metropolis\', sans-serif',
}

export type IExplorerChartParam = {
  useNavigator: boolean
  showXYAxis: boolean
}

export const useExplorerChart = (param?: IExplorerChartParam) => {
  const liveWatchTooltipFormatter = (value) => {
    let tooltipContent = ''
    value.points?.forEach((point, index) => {
      if (index > 15) {
        return
      }
      const chartColor = point.series.userOptions.color
        ? point.series.userOptions.color
        : point.color
      const dataName = point.series.name
      tooltipContent += `
<div class="flex items-center gap-x-1">
<span style="color:${chartColor};">● </span>${dataName}: ${
  currencyFormatter({
    number: parseInt(point.y),
    unit: '',
    decimalPoint: 2,
    contraction: true,
    showZero: true,
    showDecimalZero: true,
  })}</div>`
    })
    return `
<div class="xangle-charts-tooltip p-2 h-full">
  <strong>${formatDotDate(new Date(value.x))}</strong>
  ${tooltipContent}
  <div class="h-divider my-1"></div>
  <div class="flex items-center gap-x-1 justify-between">
  <strong>Total</strong>
  <strong>${
  currencyFormatter({
    number: value.points?.reduce((acc, cur) => cur.y + acc, 0),
    unit: '',
    decimalPoint: 2,
    contraction: true,
    showZero: true,
    showDecimalZero: true,
  })
}
  </strong>
</div>
</div>`
  }

  const selectedDate = ref(DateTime.now().toMillis())
  const clickedOffsetX = ref(0)
  const { chartContainer, chartOptions, highChartOptions: hOptions } = useXangleChart(undefined, true)
  chartOptions.showNavigator = param?.useNavigator ?? false
  chartOptions.yAxisOptions.left.softMin = undefined
  chartOptions.yAxisOptions.right.softMin = undefined
  chartOptions.tooltipOptions.showDecimalZero = false

  const highChartOptions = computed(() => {
    return merge(hOptions.value, {
      chart: {
        events: {
          click: function (this, evt: any) {
            try {
              if (evt && evt.xAxis && Array.isArray(evt.xAxis) && evt.xAxis[0]) {
                selectedDate.value = evt.xAxis[0].value
                clickedOffsetX.value = evt.pageX
              }
            } catch (e) {
              console.log(e)
            }
          },
        }
      },
      colors: [ getPrimaryColor(), getSecondaryColor() ],
      navigator: {
        maskFill: 'rgba(255, 255, 255, 0.10)',
        handles: {
          backgroundColor: 'black',
          borderColor: 'gray'
        },
        xAxis: {
          labels: {
            style: explorerFontStyle
          },
          gridLineColor: 'rgba(255, 255, 255, 0.10)',
        },
      },
      xAxis: {
        visible: param?.showXYAxis ?? true,
        labels: {
          style: explorerFontStyle
        },
      },
      yAxis: [
        {
          visible: param?.showXYAxis ?? true,
          labels: {
            style: explorerFontStyle
          }
        },
        {
          visible: param?.showXYAxis ?? true,
          labels: {
            style: explorerFontStyle
          }
        }
      ],
      plotOptions: {
        pie: {
          dataLabels: {
            style: {
              ...explorerFontStyle,
              color: 'white',
            }
          }
        },
        series: {
          events: {
            click: function (this, evt: any) {
              try {
                selectedDate.value = evt.point.category
                clickedOffsetX.value = evt.pageX
              } catch (e) {
                console.log(e)
              }
            },
          },
        },
      },
    })
  })

  return {
    chartContainer,
    chartOptions,
    highChartOptions,
    selectedDate,
    clickedOffsetX,
    liveWatchTooltipFormatter
  }
}