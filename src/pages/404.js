import React from 'react'
import Helmet from 'react-helmet'
import MaintenancePage from '../components/MaintenancePage'

const ErrorPage = () => (
  <>
    <Helmet>
      <title>Kai Paynter | Maintenance</title>
      <meta httpEquiv="refresh" content="0;url=/" />
      <link rel="canonical" href="https://kaipaynter.com/" />
    </Helmet>
    <MaintenancePage />
  </>
)

export default ErrorPage
