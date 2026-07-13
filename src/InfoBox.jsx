import React from 'react';

import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitRoundedIcon from '@mui/icons-material/AcUnitRounded';

import './InfoBox.css';

export default function InfoBox({info}){
    const INIT_URL = "https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=751&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const HOT_URL = "https://images.unsplash.com/photo-1504370805625-d32c54b16100?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const COLD_URL = "https://images.unsplash.com/photo-1617255469888-2da1a94c8030?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const RAIN_URL = "https://images.unsplash.com/photo-1619260584294-8a4e63f5ade5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    
    return (
      <div className="InfoBox">
        <div className="cardContainer">
          <Card sx={{ maxWidth: 345 }}>
            <CardMedia
              sx={{ height: 140 }}
              image={
                info.humidity > 65
                  ? RAIN_URL
                  : info.temp > 15
                    ? HOT_URL
                    : COLD_URL
              }
              title="weather info"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                {info.city} - {info.temp}°C 
                &nbsp;
                {
                info.humidity > 65 
                  ? <ThunderstormIcon />
                  :info.temp > 15
                  ? <SunnyIcon /> 
                  :<AcUnitRoundedIcon />
                }
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary" }}
                component={"span"}
              >
                <div>Temperature = {info.temp}&deg;C</div>
                <div>Humidity = {info.humidity}%</div>
                <div>Minimum Temperature = {info.tempMin}&deg;C</div>
                <div>Maximum Temperature = {info.tempMax}&deg;C</div>

                <div>
                  The weather can be described as <i>{info.weather}</i> and
                  feels Like = {info.feelslike}&deg;C
                </div>
              </Typography>
            </CardContent>
          </Card>
        </div>
      </div>
    );
}