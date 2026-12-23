#ifdef GL_ES
precision mediump float;
#endif

varying vec4 v_fragmentColor;
varying vec2 v_texCoord;

uniform vec2 resolution;//模糊对象的实际分辨率
uniform float blurRadius;//半径
uniform float sampleNum;//间隔的段数

const float max_its = 100.;


vec4 blur(vec2);

void main(void)
{
    vec4 col = blur(v_texCoord); //* v_fragmentColor.rgb;
    gl_FragColor = vec4(col) * v_fragmentColor;
}

vec4 blur(vec2 p)
{
    if (blurRadius > 0.0 && sampleNum > 1.0)
    {
        vec4 col = vec4(0);
        vec2 unit = 1.0 / resolution.xy;//单位坐标

        float r = blurRadius;
        float sampleStep = r / sampleNum;

        float count = 0.0;
        //遍历一个矩形，当前的坐标为中心点，遍历矩形中每个像素点的颜色
        for(float x = 0.0; x < max_its; x += 1.0)
        {
            float xn = sampleStep * x - r;
            //if((p.x + xn * unit.x + 100.0) > resolution.x) {break;}
            if(xn > r) {break;}
            for(float y = 0.0; y < max_its; y += 1.0)
            {
                float yn = sampleStep * y - r;
                //if((p.y + yn * unit.y) > resolution.y) {break;}
                if(yn > r) {break;}
                float weight = (r - abs(xn)) * (r - abs(yn));//权重，p点的权重最高，向四周依次减少
                col += texture2D(CC_Texture0, p + vec2(xn * unit.x, yn * unit.y)) * weight;
                count += weight;
            }
        }

        //for(float x = -10.0; x < 10.0; x += 2.0)
        //{
        //    for(float y = -10.0; y < 10.0; y += 2.0)
        //    {
        //        float weight = (r - abs(x)) * (r - abs(y));//权重，p点的权重最高，向四周依次减少
        //        col += texture2D(CC_Texture0, p + vec2(x * unit.x, y * unit.y)) * weight;
        //        count += weight;
        //    }
        //}





        //得到实际模糊颜色的值
        return col / count;
    }

    return texture2D(CC_Texture0, p);
}