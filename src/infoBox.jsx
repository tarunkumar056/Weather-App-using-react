import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './infoBox.css';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';


export default function InfoBox({info}){
    const INIT_URL = "https://images.unsplash.com/photo-1613931189161-1f4d2660bd1e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2xlYXIlMjBza3l8ZW58MHx8MHx8fDA%3D";
    
    const HOT_URL = " https://plus.unsplash.com/premium_photo-1726721211928-398be54193be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aG90JTIwc2Vhc29ufGVufDB8fDB8fHww";
    const COLD_URL = " https://media.istockphoto.com/id/1085020818/photo/its-the-season-of-sneezes.webp?a=1&b=1&s=612x612&w=0&k=20&c=VIXLOwHk-8I22QsZR75PnDsGqjoPXXSIEYyDptczEkc=";
    const RAINY_URL = "https://plus.unsplash.com/premium_photo-1670002347718-de1091111728?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHJhaW55JTIwc2Vhc29ufGVufDB8fDB8fHww";
    return(
        <div className="InfoBox">
            <div className='card'>
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 ? RAINY_URL : info.temp > 15 ? HOT_URL : COLD_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}{info.humidity > 80 ? <ThunderstormIcon/> : info.temp > 15 ? <SunnyIcon/> : <AcUnitIcon/>}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
          <p>Temperature: {info.temp}°C</p>
          <p>Humidity: {info.humidity}%</p>
          <p>Min Temperature: {info.tempMin}°C</p>
          <p>Max Temperature: {info.tempMax}°C</p>
          <p>The Weather can be described as <i>{info.weather}</i> and feels like {info.feelsLike}°C</p>

        </Typography>
      </CardContent>
    </Card>
    </div>
        </div>
    )
}