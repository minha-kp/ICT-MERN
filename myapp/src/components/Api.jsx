import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Grid } from '@mui/material';

const Api = () => {
    var[data,setdata] = useState([])
axios.get("https://fakestoreapi.com/products")
.then((response) => {
    console.log(response.data);
    setdata(response.data)
})

  return (
    <div>
        <br /><br /><br />
        <Grid container spacing={2}>
        {data.map((val)=>{
            return(
                
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={val.image}
        title={val.title}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {val.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {val.description}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
            )
        })}
        </Grid>
    </div>
  )
}                   

export default Api
