import React, { useState, useContext } from 'react'

import { useNavigate } from 'react-router-dom'

import { styled } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'

import { useValidPassword } from '../../hooks/useAuthHooks'
import { Password } from '../../components/authComponents'

import { AuthContext } from '../../contexts/authContext'

const StyledPaper = styled(Paper)(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(4),
}))

const ChangePassword: React.FunctionComponent<{}> = () => {
  const { password: oldPassword, setPassword: setOldPassword, passwordIsValid: oldPasswordIsValid } = useValidPassword('')
  const { password: newPassword, setPassword: setNewPassword, passwordIsValid: newPasswordIsValid } = useValidPassword('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const isValid =
    !oldPasswordIsValid ||
    oldPassword.length === 0 ||
    !newPasswordIsValid ||
    newPassword.length === 0

  const navigate = useNavigate()

  const authContext = useContext(AuthContext)

  const changePasswordClicked = async () => {
    try {
      await authContext.changePassword(oldPassword, newPassword)
      setError('')
      setSuccess('Password changed successfully')
    } catch (err) {
      setSuccess('')
      if (err instanceof Error) {
        setError(err.message)
      }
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
              <Typography variant="h3">Change Password</Typography>
            </Box>

            {/* Change Password Form */}
            <Box width="80%" m={1}>
              <Password label="Old Password" passwordIsValid={oldPasswordIsValid} setPassword={setOldPassword} />
            </Box>
            <Box width="80%" m={1}>
              <Password label="New Password" passwordIsValid={newPasswordIsValid} setPassword={setNewPassword} />
            </Box>

            {/* Error/Success */}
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
                  <Button disabled={isValid} color="primary" variant="contained" onClick={changePasswordClicked}>
                    Change Password
                  </Button>
                </Box>
              </Grid>
            </Box>
          </Grid>
        </StyledPaper>
      </Grid>
    </Grid>
  )
}

export default ChangePassword
