import React from 'react'
import Helmet from 'react-helmet'
import MaintenancePage from '../components/MaintenancePage'

const IndexPage = () => (
  <>
    <Helmet>
      <title>Kai Paynter | Maintenance</title>
      <meta
        name="description"
        content="Kai Paynter's website is currently undergoing maintenance."
      />
      <link rel="canonical" href="https://kaipaynter.com/" />
    </Helmet>
    <MaintenancePage />
  </>
)

export default IndexPage
