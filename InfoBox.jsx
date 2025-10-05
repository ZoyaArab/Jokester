import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

const InfoBox = ({data}) => {
  return (
    <div style={{display:'flex',justifyContent:"center",alignItems:"center",marginTop:"30px"}}>
      <Card sx={{ maxWidth: 400 }}>
      <CardMedia
            component="img"
            image={`https://openweathermap.org/img/wn/${data.icon}@2x.png`}
            alt="weather icon"
            sx={{height:140 }}
          />
        <CardContent>
        <Typography gutterBottom variant="h5" component="div">
        {data.city_name}
         </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
           Temperature:{(data.temp -272.15).toFixed(2)},°C<br/>
           Max. Temperature:{(data.temp_max -272.15).toFixed(2)},°C<br/>
           Min Temperature:{(data.temp_min -272.15).toFixed(2)},°C<br/>
           Humidity:{data.humidity}<br/>
         </Typography>
        </CardContent>
    </Card>
    </div>
  )
}

export default InfoBox