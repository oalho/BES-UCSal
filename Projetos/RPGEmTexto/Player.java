package Projetos.RPGEmTexto;

public class Player {

    private String nome;
    private Integer vida;
    private Integer level;

    public Player(){
        super();
    }

    public Player (String nome, Integer vida, Integer level){
        this.nome = nome;
        this.vida = vida;
        this.level = level;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public Integer getVida() {
        return vida;
    }

    public void setVida(Integer vida) {
        this.vida = vida;
    }

    public Integer getLevel() {
        return level;
    }

    public void setLevel(Integer level) {
        this.level = level;
    }
   
}