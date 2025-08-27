/**
 * @file Login page
 * @author Surmon <https://github.com/surmon-china>
 */

import classnames from 'classnames'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Spin, Input, Button, Space, Typography } from 'antd'
import * as Icons from '@ant-design/icons'
import { RoutesKey, RoutesPath } from '@/routes'
import { authLogin } from '@/apis/auth'
import tokenService from '@/services/token'
import styles from './style.module.less'



export const HelloPage: React.FC = () => {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [inputValue, setInputValue] = useState('')
  const [isLoggingIn, setLoggingIn] = useState(false)

  const login = async (username: string, password: string) => {
    try {
      setLoggingIn(true)
      const newAuth = await authLogin(username, password)
      tokenService.setToken(newAuth.access_token, newAuth.expires_in)
      navigate(RoutesPath[RoutesKey.Dashboard])
    } catch (error) {
      console.warn('Login failed！', error)
      return Promise.reject(error)
    } finally {
      setLoggingIn(false)
    }
  }

  const handleInputKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
    // if (event.key === 'Escape') {
    //   switchToIcon()
    // }
    if (event.key === 'Enter') {
      if (inputValue) {
        login(username, inputValue)
      }
    }
  }

  const passwordInput = (
    <Input.Password
      className={styles.input}
      id="password"
      size="large"
      placeholder="密码"
      disabled={isLoggingIn}
      value={inputValue}
      visibilityToggle={false}
      onKeyDownCapture={handleInputKeyDown}
      onInput={(event) => setInputValue((event.target as any).value)}
    />
  )

  const Login = (
    <Space direction="vertical" className={styles.loginForm}>
      <Input
        className={styles.input}
        id="username"
        size="large"
        autoFocus={true}
        disabled={isLoggingIn}
        value={username}
        placeholder="用户名"
        onInput={(event) => setUsername((event.target as any).value)}
      />
      {passwordInput}
      <Button type="primary" size="large" block onClick={() => login(username, inputValue)}>
        登录
      </Button>
    </Space>
  )

  return (
    <div
      className={classnames(styles.helloPage, styles.inputing, styles.bg)}
    >
      {/* 保持原有的 JSX 结构不变 */}
      <Spin spinning={isLoggingIn} indicator={<Icons.LoadingOutlined />}>
        <Typography.Title style={{ textAlign: 'center' }}>
          BOT Manager
        </Typography.Title>
        {Login}
      </Spin>
    </div>
  );
}
