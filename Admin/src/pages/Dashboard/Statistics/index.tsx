import React from 'react'
import { Link } from 'react-router-dom'
import { Flex, Divider, Rate, Typography } from 'antd'
import * as Icons from '@ant-design/icons'
import { Statistics } from '@/apis/system'
import { RoutesKey, RoutesPath } from '@/routes'
import { numberToKilo } from '@/transforms/number'
import { StatisticCard } from './Card'

import styles from './style.module.less'
import { CheckAccountDTO } from '@/apis/account'

export const getStatisticsCards = (statistics: CheckAccountDTO | null, loading: boolean) => {
  return [
    <StatisticCard
      key="views"
      loading={loading}
      title="用户账面余额"
      value={((statistics?.accountBalanceTotal || 0) / 100).toFixed(2)}
      suffix="元"
      icon={<Icons.EyeOutlined />}
      // extra={
      //   <Flex justify="space-between">
      //     <Typography.Text type="secondary">
      //       累计阅读 <strong>{numberToKilo(statistics?.totalViews ?? 0)}</strong>
      //     </Typography.Text>
      //     <Link className={styles.link} to={RoutesPath[RoutesKey.ArticlePost]}>
      //       <Icons.EditOutlined /> 写文章
      //     </Link>
      //   </Flex>
      // }
    />,
    <StatisticCard
      key="comments"
      loading={loading}
      title="平台流水余额"
      value={((statistics?.accountLogBalanceTotal || 0) / 100).toFixed(2)}
      suffix="元"
      icon={<Icons.CommentOutlined />}
      // extra={
      //   <Flex justify="space-between" align="center">
      //     <Link className={styles.link} to={RoutesPath[RoutesKey.Comment]}>
      //       管理评论
      //     </Link>
      //     <Divider type="vertical" />
      //     <Link className={styles.link} to={RoutesPath[RoutesKey.Comment] + '?post_id=0'}>
      //       查看留言
      //     </Link>
      //   </Flex>
      // }
    />,
    <StatisticCard
      key="likes"
      loading={loading}
      title="平台流水入账"
      value={((statistics?.accountLogIncomeTotal || 0) / 100).toFixed(2)}
      suffix="元"
      icon={<Icons.HeartOutlined />}
      // extra={
      //   <Flex justify="space-between">
      //     <Rate count={5} disabled allowHalf value={statistics?.averageEmotion} />
      //     <Link className={styles.link} to={RoutesPath[RoutesKey.Feedback]}>
      //       站点反馈
      //     </Link>
      //   </Flex>
      // }
    />,
    <StatisticCard
      key="contents"
      loading={loading}
      title="平台流水出账"
      value={((statistics?.accountLogOutcomeTotal || 0) / 100).toFixed(2)}
      suffix="元"
      icon={<Icons.CoffeeOutlined />}
      // extra={
      //   <Flex justify="space-between">
      //     <Typography.Text type="secondary">
      //       <strong>{statistics?.tags ?? '-'}</strong> 个文章标签
      //     </Typography.Text>
      //     <Link className={styles.link} to={RoutesPath[RoutesKey.Tag]}>
      //       管理标签
      //     </Link>
      //   </Flex>
      // }
    />
  ]
}
