import React, { useState, useContext } from 'react'

import { useNavigate } from 'react-router-dom'

import { styled } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'

import { useValidUsername } from '../../hooks/useAuthHooks'
import { Username } from '../../components/authComponents'

import { AuthContext } from '../../contexts/authContext'

const StyledPaper = styled(Paper)(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(4),
}))

const RequestCode: React.FunctionComponent<{}> = () => {
  const { username, setUsername, usernameIsValid } = useValidUsername('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const isValid = !usernameIsValid || username.length === 0

  const navigate = useNavigate()

  const authContext = useContext(AuthContext)

  const sendClicked = async () => {
    try {
      await authContext.sendCode(username)
      setError('')
      setSuccess('Code sent to your email')
    } catch (err) {
      setError('Error sending code')
      setSuccess('')
    }
  }

  return (
    <Grid
      container
      direction="row"
      justifyContent="center"
      alignItems="center"
      sx={{ height: '100vh' }}
    >
      <Grid item xs={11} sm={6} lg={4}>
        <StyledPaper>
          <Grid container direction="column" justifyContent="center" alignItems="center">
            {/* Title */}
            <Box m={2}>
              <Typography variant="h3">Request Code</Typography>
            </Box>

            {/* Request Code Form */}
            <Box width="80%" m={1}>
              <Username usernameIsValid={usernameIsValid} setUsername={setUsername} />
            </Box>
            {error && (
              <Box mt={2}>
                <Typography color="error" variant="body2">
                  {error}
                </Typography>
              </Box>
            )}
            {success && (
              <Box mt={2}>
                <Typography color="primary" variant="body2">
                  {success}
                </Typography>
              </Box>
            )}

            {/* Buttons */}
            <Box mt={2}>
              <Grid container direction="row" justifyContent="center">
                <Box m={1}>
                  <Button color="secondary" variant="contained" onClick={() => navigate(-1)}>
                    Cancel
                  </Button>
                </Box>
                <Box m={1}>
                  <Button disabled={isValid} color="primary" variant="contained" onClick={sendClicked}>
                    Send Code
                  </Button>
                </Box>
              </Grid>
            </Box>
            <Box mt={2}>
              <Button onClick={() => navigate('/forgotpassword')} variant="text">
                Enter Code
              </Button>
            </Box>
          </Grid>
        </StyledPaper>
      </Grid>
    </Grid>
  )
}

export default RequestCode
